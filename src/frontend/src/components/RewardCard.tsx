import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Crown, Gem, Gift, Heart, Star, Zap } from "lucide-react";
import type { AvailableCode } from "../backend.d";
import { prefillHeroCode } from "./HeroSection";

const CARD_GRADIENTS = [
  "linear-gradient(135deg, #1e3a5f 0%, #16B7B3 100%)",
  "linear-gradient(135deg, #16B7B3 0%, #0d9488 100%)",
  "linear-gradient(135deg, #166534 0%, #22c55e 100%)",
  "linear-gradient(135deg, #991b1b 0%, #f87171 100%)",
  "linear-gradient(135deg, #4c1d95 0%, #a78bfa 100%)",
  "linear-gradient(135deg, #1e40af 0%, #60a5fa 100%)",
];

const CARD_ICONS = [Gift, Zap, Star, Crown, Heart, Gem];

interface RewardCardProps {
  code: AvailableCode;
}

export default function RewardCard({ code }: RewardCardProps) {
  const idx = Number(code.id) % 6;
  const gradient = CARD_GRADIENTS[idx];
  const Icon = CARD_ICONS[idx];
  const maxClaims = Number(code.maxClaims);
  const currentClaims = Number(code.currentClaims);
  const remaining = maxClaims - currentClaims;
  const progressPct = maxClaims > 0 ? (currentClaims / maxClaims) * 100 : 0;
  const isFull = remaining <= 0;

  const handleClaim = () => {
    prefillHeroCode(code.code);
  };

  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border flex flex-col transition-transform hover:-translate-y-1 hover:shadow-md">
      {/* Gradient top */}
      <div
        className="h-28 flex flex-col items-center justify-center gap-2 relative p-4"
        style={{ background: gradient }}
      >
        <Icon className="w-8 h-8 text-white" />
        <span className="text-white font-bold text-sm tracking-widest font-mono">
          {code.code}
        </span>
        {!code.isActive && (
          <span className="absolute top-2 right-2 text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">
            Inactive
          </span>
        )}
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-bold text-foreground text-sm leading-tight">
            {code.rewardName}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
            {code.description}
          </p>
        </div>

        {/* Progress */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Claims</span>
            <span
              className={
                isFull
                  ? "text-destructive font-semibold"
                  : "text-success font-semibold"
              }
            >
              {remaining > 0 ? `${remaining} left` : "Fully claimed"}
            </span>
          </div>
          <Progress value={progressPct} className="h-1.5" />
          <div className="text-xs text-muted-foreground text-right">
            {currentClaims}/{maxClaims}
          </div>
        </div>

        <Button
          onClick={handleClaim}
          disabled={!code.isActive || isFull}
          className="w-full mt-auto font-semibold text-sm h-9 bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
          data-ocid="rewards.primary_button"
        >
          {isFull ? "Fully Claimed" : "CLAIM NOW"}
        </Button>
      </div>
    </div>
  );
}
