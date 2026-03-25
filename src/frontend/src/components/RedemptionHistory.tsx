import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, CheckCircle, Clock, Lock } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useMyRedemptions } from "../hooks/useQueries";

const timeAgo = (ns: bigint) => {
  const ms = Number(ns / 1_000_000n);
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

const SKELETONS = [0, 1, 2, 3];

export default function RedemptionHistory() {
  const { identity, login } = useInternetIdentity();
  const { data: redemptions, isLoading } = useMyRedemptions();

  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-5">
      <h2 className="text-xl font-bold text-foreground mb-4">
        Your Redemption History
      </h2>

      {!identity ? (
        <div
          className="flex flex-col items-center gap-3 py-10 text-center"
          data-ocid="history.empty_state"
        >
          <Lock className="w-10 h-10 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground">
            Login to view your redemption history
          </p>
          <button
            type="button"
            onClick={login}
            className="text-sm font-semibold text-primary hover:underline"
            data-ocid="history.button"
          >
            Login now →
          </button>
        </div>
      ) : isLoading ? (
        <div className="space-y-3" data-ocid="history.loading_state">
          {SKELETONS.map((i) => (
            <Skeleton key={i} className="h-14 rounded-lg" />
          ))}
        </div>
      ) : redemptions && redemptions.length > 0 ? (
        <div className="space-y-2">
          {redemptions.map((r, i) => (
            <div
              key={`${r.code}-${r.redeemedAt.toString()}`}
              className="flex items-center gap-3 p-3 rounded-lg bg-secondary border border-border"
              data-ocid={`history.item.${i + 1}`}
            >
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">
                  {r.rewardName}
                </p>
                <p className="text-xs text-muted-foreground font-mono">
                  {r.code}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge className="text-xs bg-success/10 text-success border-0 hover:bg-success/20">
                  Claimed
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {timeAgo(r.redeemedAt)}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="flex flex-col items-center gap-3 py-10 text-center"
          data-ocid="history.empty_state"
        >
          <AlertCircle className="w-10 h-10 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground">No redemptions yet</p>
          <p className="text-xs text-muted-foreground">
            Claim a code above to get started!
          </p>
        </div>
      )}

      {/* How it works hint */}
      <div id="how" className="mt-4 pt-4 border-t border-border">
        <h3 className="text-sm font-bold text-foreground mb-2 flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-primary" />
          How It Works
        </h3>
        <ol className="space-y-1 text-xs text-muted-foreground list-none">
          <li className="flex gap-2">
            <span className="text-primary font-bold">1.</span> Find a reward
            code below
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">2.</span> Click "CLAIM NOW"
            to auto-fill
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">3.</span> Hit "Redeem Code"
            button
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">4.</span> Enjoy your free
            reward! 🎉
          </li>
        </ol>
      </div>
    </div>
  );
}
