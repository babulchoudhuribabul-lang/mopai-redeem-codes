import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AvailableCode {
    id: bigint;
    maxClaims: bigint;
    code: string;
    createdAt: bigint;
    description: string;
    isActive: boolean;
    rewardName: string;
    currentClaims: bigint;
}
export interface RedemptionRecord {
    redeemedAt: bigint;
    code: string;
    userId: Principal;
    rewardName: string;
}
export interface UserProfile {
    name: string;
}
export type RedeemResult = {
    __kind__: "error";
    error: string;
} | {
    __kind__: "success";
    success: {
        rewardName: string;
    };
};
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCode(code: string, rewardName: string, description: string, maxClaims: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deactivateCode(id: bigint): Promise<void>;
    getAllRedemptions(): Promise<Array<RedemptionRecord>>;
    getAvailableCodes(): Promise<Array<AvailableCode>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCodeById(id: bigint): Promise<AvailableCode | null>;
    getMyRedemptions(): Promise<Array<RedemptionRecord>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    redeemCode(code: string): Promise<RedeemResult>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
