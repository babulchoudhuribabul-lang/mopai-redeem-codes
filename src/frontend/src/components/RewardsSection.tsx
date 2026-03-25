import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import { useAvailableCodes } from "../hooks/useQueries";
import RedemptionHistory from "./RedemptionHistory";
import RewardCard from "./RewardCard";

const SKELETONS = [0, 1, 2, 3, 4, 5];

export default function RewardsSection() {
  const { data: codes, isLoading } = useAvailableCodes();

  return (
    <section id="rewards" className="py-16" style={{ background: "#F5F8FB" }}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Featured Rewards */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">
                Featured Rewards
              </h2>
              <span className="text-sm text-muted-foreground">
                {codes
                  ? `${codes.filter((c) => c.isActive).length} active`
                  : ""}
              </span>
            </div>

            {isLoading ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
                data-ocid="rewards.loading_state"
              >
                {SKELETONS.map((i) => (
                  <Skeleton key={i} className="h-52 rounded-xl" />
                ))}
              </div>
            ) : codes && codes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {codes.map((c, i) => (
                  <motion.div
                    key={c.id.toString()}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    data-ocid={`rewards.item.${i + 1}`}
                  >
                    <RewardCard code={c} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div
                className="text-center py-16 text-muted-foreground"
                data-ocid="rewards.empty_state"
              >
                <p className="text-lg">No reward codes available right now.</p>
                <p className="text-sm mt-1">Check back soon for new codes!</p>
              </div>
            )}
          </div>

          {/* Redemption History Sidebar */}
          <div id="history" className="w-full lg:w-80 xl:w-96">
            <RedemptionHistory />
          </div>
        </div>
      </div>
    </section>
  );
}
