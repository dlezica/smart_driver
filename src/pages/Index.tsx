import { motion } from "framer-motion";
import {
  Gauge,
  Route,
  Zap,
  CornerDownRight,
  Moon,
  ShieldAlert,
} from "lucide-react";
import ScoreGauge from "@/components/ScoreGauge";
import MetricCard from "@/components/MetricCard";
import BenefitsSection from "@/components/BenefitsSection";
import CrashDetection from "@/components/CrashDetection";
import MonthlyProgress from "@/components/MonthlyProgress";

const metrics = [
  {
    icon: Route,
    title: "Kilómetros",
    value: "1,240 km",
    score: 85,
    description: "Distancia recorrida este mes",
  },
  {
    icon: Gauge,
    title: "Velocidad",
    value: "92%",
    score: 92,
    description: "Respeto de límites",
  },
  {
    icon: Zap,
    title: "Aceleración",
    value: "78%",
    score: 78,
    description: "Suavidad al acelerar",
  },
  {
    icon: ShieldAlert,
    title: "Frenado",
    value: "65%",
    score: 65,
    description: "Frenadas bruscas evitadas",
  },
  {
    icon: CornerDownRight,
    title: "Giros",
    value: "88%",
    score: 88,
    description: "Suavidad en curvas",
  },
  {
    icon: Moon,
    title: "Nocturno",
    value: "4.2 hs",
    score: 55,
    description: "Manejo entre 23:00 - 05:00",
  },
];

const Index = () => {
  const overallScore = 78;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-lg items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <ShieldAlert className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-base font-bold text-foreground">
              DriveScore
            </span>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
            <span className="text-xs font-semibold text-foreground">JP</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-5 pb-10 pt-6">
        {/* Hero Score */}
        <motion.section
          className="flex flex-col items-center py-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.p
            className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Tu Score General
          </motion.p>
          <ScoreGauge score={overallScore} label="Febrero 2026" size={220} />
        </motion.section>

        {/* Metrics Grid */}
        <section className="mt-6">
          <h2 className="mb-4 font-display text-lg font-semibold text-foreground">
            Métricas de Conducción
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {metrics.map((metric, i) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                <MetricCard {...metric} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Monthly Progress */}
        <MonthlyProgress />

        {/* Benefits */}
        <BenefitsSection />

        {/* Crash Detection */}
        <CrashDetection />
      </main>
    </div>
  );
};

export default Index;
