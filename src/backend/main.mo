import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  type AvailableCode = {
    id : Nat;
    code : Text;
    rewardName : Text;
    description : Text;
    maxClaims : Nat;
    currentClaims : Nat;
    isActive : Bool;
    createdAt : Int;
  };

  type RedemptionRecord = {
    userId : Principal;
    code : Text;
    rewardName : Text;
    redeemedAt : Int;
  };

  module RedemptionRecord {
    public func compare(a : RedemptionRecord, b : RedemptionRecord) : Order.Order {
      Int.compare(a.redeemedAt, b.redeemedAt);
    };
  };

  public type RedeemResult = {
    #success : { rewardName : Text };
    #error : Text;
  };

  public type UserProfile = {
    name : Text;
  };

  // Component state: Access control
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Persistent state
  var nextId = 1;
  let codes = Map.empty<Nat, AvailableCode>();
  let userRedemptions = Map.empty<Principal, [RedemptionRecord]>();
  let codeClaims = Map.empty<Text, Nat>();
  let codeToId = Map.empty<Text, Nat>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Helper
  func isValidCode(code : ?AvailableCode) : Bool {
    switch (code) {
      case (null) { false };
      case (?c) { c.isActive and c.currentClaims < c.maxClaims };
    };
  };

  // User profile functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Public functions
  public shared ({ caller }) func addCode(code : Text, rewardName : Text, description : Text, maxClaims : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Access denied. Only admin can perform this action");
    };

    if (codeToId.containsKey(code)) {
      Runtime.trap("Code already exists");
    };

    let newCode : AvailableCode = {
      id = nextId;
      code;
      rewardName;
      description;
      maxClaims;
      currentClaims = 0;
      isActive = true;
      createdAt = Time.now();
    };

    codes.add(nextId, newCode);
    codeToId.add(code, nextId);
    codeClaims.add(code, 0);
    nextId += 1;
  };

  public shared ({ caller }) func redeemCode(code : Text) : async RedeemResult {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can redeem codes");
    };

    switch (codeToId.get(code)) {
      case (null) { #error("Invalid code") };
      case (?id) {
        let codeEntry = codes.get(id);

        if (not isValidCode(codeEntry)) {
          return #error("Redeem code is not valid or out of claims");
        };

        switch (userRedemptions.get(caller)) {
          case (null) {};
          case (?redemptions) {
            if (redemptions.any(func(r) { r.code == code })) {
              return #error("You have already redeemed this code");
            };
          };
        };

        switch (codeClaims.get(code)) {
          case (null) { return #error("Invalid code") };
          case (?currentClaims) {
            let rewardName = switch (codeEntry) {
              case (?ac) { ac.rewardName };
              case (null) { Runtime.trap("Code not found") };
            };

            let redemptionRecord : RedemptionRecord = {
              userId = caller;
              code;
              rewardName;
              redeemedAt = Time.now();
            };

            codes.add(
              id,
              switch (codeEntry) {
                case (?ac) { { ac with currentClaims = currentClaims + 1 } };
                case (null) { Runtime.trap("Code not found") };
              },
            );

            codeClaims.add(code, currentClaims + 1);

            switch (userRedemptions.get(caller)) {
              case (null) { userRedemptions.add(caller, [redemptionRecord]) };
              case (?redemptions) {
                userRedemptions.add(
                  caller,
                  redemptions.concat([redemptionRecord]),
                );
              };
            };

            #success({ rewardName });
          };
        };
      };
    };
  };

  public query ({ caller }) func getAvailableCodes() : async [AvailableCode] {
    codes.values().toArray().filter(
      func(c) {
        c.isActive and c.currentClaims < c.maxClaims
      }
    );
  };

  public query ({ caller }) func getMyRedemptions() : async [RedemptionRecord] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view redemption history");
    };

    switch (userRedemptions.get(caller)) {
      case (null) { [] };
      case (?redemptions) {
        redemptions.sort();
      };
    };
  };

  public shared ({ caller }) func getAllRedemptions() : async [RedemptionRecord] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    userRedemptions.values().toArray().flatten().sort().reverse();
  };

  public shared ({ caller }) func deactivateCode(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };

    switch (codes.get(id)) {
      case (null) { Runtime.trap("Code not found") };
      case (?c) {
        codes.add(id, { c with isActive = false });
      };
    };
  };

  public query ({ caller }) func getCodeById(id : Nat) : async ?AvailableCode {
    codes.get(id);
  };

  // Seed sample reward codes
  system func preupgrade() {};
  system func postupgrade() {
    codes.clear();
    codeClaims.clear();
    codeToId.clear();
    nextId := 1;
    codes.add(1, {
      id = 1;
      code = "MOPAI100";
      rewardName = "100 MOPAI Coins";
      description = "Get 100 MOPAI coins instantly";
      maxClaims = 50;
      currentClaims = 0;
      isActive = true;
      createdAt = Time.now();
    });
    codeToId.add("MOPAI100", 1);
    codeClaims.add("MOPAI100", 0);

    codes.add(2, {
      id = 2;
      code = "FREE50";
      rewardName = "50 Bonus Points";
      description = "Free 50 bonus points";
      maxClaims = 100;
      currentClaims = 0;
      isActive = true;
      createdAt = Time.now();
    });
    codeToId.add("FREE50", 2);
    codeClaims.add("FREE50", 0);

    codes.add(3, {
      id = 3;
      code = "BONUS200";
      rewardName = "200 Bonus Credits";
      description = "Claim 200 bonus credits";
      maxClaims = 20;
      currentClaims = 0;
      isActive = true;
      createdAt = Time.now();
    });
    codeToId.add("BONUS200", 3);
    codeClaims.add("BONUS200", 0);

    codes.add(4, {
      id = 4;
      code = "VIP500";
      rewardName = "VIP 500 Reward";
      description = "Exclusive 500 reward for VIPs";
      maxClaims = 10;
      currentClaims = 0;
      isActive = true;
      createdAt = Time.now();
    });
    codeToId.add("VIP500", 4);
    codeClaims.add("VIP500", 0);

    codes.add(5, {
      id = 5;
      code = "GIFT25";
      rewardName = "25 Gift Tokens";
      description = "Special 25 gift tokens";
      maxClaims = 75;
      currentClaims = 0;
      isActive = true;
      createdAt = Time.now();
    });
    codeToId.add("GIFT25", 5);
    codeClaims.add("GIFT25", 0);

    nextId := 6;
  };
};
