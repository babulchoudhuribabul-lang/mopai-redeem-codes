import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Tag } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useRedeemCode } from "../hooks/useQueries";

const DOTS = [0, 1, 2, 3, 4, 5, 6, 7];

let globalSetCode: ((code: string) => void) | null = null;
export function prefillHeroCode(code: string) {
  if (globalSetCode) globalSetCode(code);
  const el = document.getElementById("hero-code-input");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
}

export default function HeroSection() {
  const [code, setCode] = useState("");
  const { identity, login } = useInternetIdentity();
  const redeemMutation = useRedeemCode();

  globalSetCode = setCode;

  const handleRedeem = async () => {
    if (!identity) {
      toast.info("Please login to redeem codes", {
        action: { label: "Login", onClick: login },
      });
      return;
    }
    if (!code.trim()) {
      toast.error("Please enter a reward code");
      return;
    }
    const result = await redeemMutation.mutateAsync(code.trim().toUpperCase());
    if (result.__kind__ === "success") {
      toast.success(`🎉 Success! You claimed: ${result.success.rewardName}`);
      setCode("");
    } else {
      toast.error(result.error);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden py-20 md:py-28"
      style={{
        background:
          "linear-gradient(135deg, #EAF7FF 0%, #DFF6F2 50%, #E8F8EE 100%)",
      }}
    >
      {/* Decorative shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-8 left-8 w-16 h-16 rounded-full bg-primary/10" />
        <div className="absolute top-20 right-16 w-6 h-6 rotate-45 bg-primary/20" />
        <div className="absolute bottom-16 left-24 w-10 h-10 rotate-12 rounded-lg bg-warning/20" />
        <div className="absolute bottom-12 right-12 w-20 h-20 rounded-full bg-success/10" />
        <div className="absolute top-1/2 left-4 w-4 h-4 rotate-45 bg-primary/15" />
        <div className="absolute top-1/3 right-8 w-8 h-8 rounded-full bg-primary/10" />
        {DOTS.map((i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary/20"
            style={{
              top: `${10 + i * 10}%`,
              right: `${3 + (i % 3) * 4}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <Tag className="w-3.5 h-3.5" />
            100% Free Rewards • No Purchase Required
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-4 leading-tight">
            Claim Your <span className="text-primary">Free Rewards!</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-10">
            Enter your exclusive Mopai promo code below and instantly unlock
            free rewards, bonuses, and gifts. No strings attached — 100% working
            codes updated daily.
          </p>

          {/* Code input */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-lg w-full mx-auto">
            <Input
              id="hero-code-input"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && handleRedeem()}
              placeholder="Enter promo code (e.g. MOPAI100)"
              className="h-12 text-base font-mono tracking-widest border-2 border-border focus:border-primary bg-white/80 backdrop-blur-sm"
              data-ocid="redeem.input"
            />
            <Button
              onClick={handleRedeem}
              disabled={redeemMutation.isPending}
              className="h-12 px-6 font-semibold text-base whitespace-nowrap bg-primary hover:bg-primary/90 text-primary-foreground"
              data-ocid="redeem.primary_button"
            >
              {redeemMutation.isPending ? (
                "Redeeming..."
              ) : (
                <>
                  Redeem Code <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Try example codes:{" "}
            <code className="font-mono font-semibold text-primary">
              MOPAI100
            </code>
            ,{" "}
            <code className="font-mono font-semibold text-primary">FREE50</code>
            ,{" "}
            <code className="font-mono font-semibold text-primary">
              BONUS200
            </code>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
