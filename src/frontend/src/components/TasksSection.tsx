import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Bell,
  CheckCircle2,
  Copy,
  Heart,
  Share2,
  Star,
  Youtube,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { prefillHeroCode } from "./HeroSection";

const TASKS = [
  {
    id: 1,
    icon: Youtube,
    title: "Subscribe on YouTube",
    desc: "Subscribe to our YouTube channel for daily updates",
    code: "MOPAI100",
    reward: "100 MOPAI Coins",
  },
  {
    id: 2,
    icon: Share2,
    title: "Share This App",
    desc: "Share the Mopai rewards app with your friends",
    code: "FREE50",
    reward: "50 Bonus Points",
  },
  {
    id: 3,
    icon: Heart,
    title: "Like Our Page",
    desc: "Like and follow our official social media page",
    code: "BONUS200",
    reward: "200 Bonus Credits",
  },
  {
    id: 4,
    icon: Star,
    title: "Rate the App",
    desc: "Give us a 5-star rating to support Mopai",
    code: "VIP500",
    reward: "VIP 500 Reward",
  },
  {
    id: 5,
    icon: Bell,
    title: "Enable Notifications",
    desc: "Turn on notifications to never miss new codes",
    code: "GIFT25",
    reward: "25 Gift Tokens",
  },
];

const TODAY = new Date().toISOString().slice(0, 10);

function isCompletedToday(taskId: number): boolean {
  return localStorage.getItem(`mopai_task_${taskId}`) === TODAY;
}

export default function TasksSection() {
  const [completed, setCompleted] = useState<Set<number>>(() => {
    const s = new Set<number>();
    for (const t of TASKS) {
      if (isCompletedToday(t.id)) s.add(t.id);
    }
    return s;
  });

  const completeTask = (id: number) => {
    localStorage.setItem(`mopai_task_${id}`, TODAY);
    setCompleted((prev) => new Set([...prev, id]));
    toast.success("Task completed! Your reward code is now unlocked 🎉");
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success(`Code ${code} copied to clipboard!`);
  };

  return (
    <section
      id="tasks"
      className="py-16 md:py-24"
      style={{
        background:
          "linear-gradient(135deg, #f0f4ff 0%, #ede9ff 40%, #e8f4ff 100%)",
      }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold mb-4">
            <Star className="w-3.5 h-3.5" />
            Daily Tasks
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
            Complete Tasks, Unlock{" "}
            <span className="text-purple-600">Rewards</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Complete tasks to unlock exclusive reward codes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TASKS.map((task, index) => {
            const Icon = task.icon;
            const done = completed.has(task.id);
            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="relative overflow-hidden h-full border border-white/60 bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
                  {done && (
                    <div className="absolute top-3 right-3 z-10">
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    </div>
                  )}
                  <CardContent className="p-6 flex flex-col gap-4 h-full">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-foreground text-base leading-tight">
                          {task.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mt-1">
                          {task.desc}
                        </p>
                      </div>
                    </div>

                    <Badge
                      variant="secondary"
                      className="self-start bg-purple-50 text-purple-700 border border-purple-200 text-xs"
                    >
                      🎁 {task.reward}
                    </Badge>

                    {!done ? (
                      <Button
                        className="mt-auto w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold"
                        onClick={() => completeTask(task.id)}
                        data-ocid={`task.primary_button.${index + 1}`}
                      >
                        Complete Task
                      </Button>
                    ) : (
                      <div className="mt-auto flex flex-col gap-3">
                        <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-green-50 border border-green-200">
                          <code className="font-mono font-bold text-green-700 text-base tracking-widest flex-1">
                            {task.code}
                          </code>
                          <button
                            type="button"
                            onClick={() => copyCode(task.code)}
                            className="text-green-600 hover:text-green-800 transition-colors"
                            data-ocid={`task.secondary_button.${index + 1}`}
                            title="Copy code"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyCode(task.code)}
                            className="border-green-300 text-green-700 hover:bg-green-50"
                            data-ocid={`task.toggle.${index + 1}`}
                          >
                            <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => prefillHeroCode(task.code)}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground"
                            data-ocid={`task.submit_button.${index + 1}`}
                          >
                            Redeem Now
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
