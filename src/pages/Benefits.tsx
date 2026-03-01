import { motion } from "framer-motion";
import { ArrowLeft, Shield, Wrench, Fuel, Car, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import { benefits as benefitsData, demoUser, getLevel } from "@/lib/demoData";

const iconMap: Record<string, React.ElementType> = {
  shield: Shield,
  wrench: Wrench,
  fuel: Fuel,
  car: Car,
};

const levelOrder = ["bronce", "plata", "oro", "elite"];

const Benefits = () => {
  const navigate = useNavigate();
  const userLevel = getLevel(demoUser.score);
  const userLevelIndex = levelOrder.indexOf(userLevel);

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="flex items-center gap-3 px-5 pb-2 pt-5">
        <button onClick={() => navigate("/dashboard")} className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary">
          <ArrowLeft className="h-4 w-4 text-foreground" />
        </button>
        <h1 className="font-display text-lg font-bold text-foreground">Beneficios</h1>
      </header>

      <main className="mx-auto max-w-lg px-5">
        <motion.p
          className="mt-4 text-xs text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Disponibles según tu nivel actual: <span className="font-semibold capitalize text-primary">{userLevel}</span>
        </motion.p>

        <div className="mt-4 flex flex-col gap-3">
          {benefitsData.map((benefit, i) => {
            const Icon = iconMap[benefit.icon] || Shield;
            const requiredIndex = levelOrder.indexOf(benefit.requiredLevel);
            const isAvailable = userLevelIndex >= requiredIndex;

            return (
              <motion.div
                key={benefit.id}
                className={`relative overflow-hidden rounded-xl border bg-card p-4 ${
                  isAvailable ? "border-primary/20" : "border-border opacity-60"
                }`}
                style={{ boxShadow: isAvailable ? "var(--shadow-card)" : undefined }}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
              >
                <div className="flex items-start gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    isAvailable ? "bg-primary/10" : "bg-muted"
                  }`}>
                    {isAvailable ? (
                      <Icon className="h-6 w-6 text-primary" />
                    ) : (
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-foreground">{benefit.title}</h3>
                      <span className={`font-display text-xl font-bold ${isAvailable ? "text-primary" : "text-muted-foreground"}`}>
                        {benefit.discount}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{benefit.description}</p>
                    <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${
                      isAvailable
                        ? "bg-success/10 text-success"
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {isAvailable ? "Disponible" : `Nivel ${benefit.requiredLevel} requerido`}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Benefits;
