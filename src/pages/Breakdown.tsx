import { motion } from "framer-motion";
import { ArrowLeft, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import { drivingMetrics } from "@/lib/demoData";

const statusColors = {
  good: { bg: "bg-success/10", text: "text-success", label: "Bueno" },
  warning: { bg: "bg-warning/10", text: "text-warning", label: "Moderado" },
  danger: { bg: "bg-danger/10", text: "text-danger", label: "A mejorar" },
};

const Breakdown = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="flex items-center gap-3 px-5 pb-2 pt-5">
        <button onClick={() => navigate("/dashboard")} className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary">
          <ArrowLeft className="h-4 w-4 text-foreground" />
        </button>
        <h1 className="font-display text-lg font-bold text-foreground">Detalle del Score</h1>
      </header>

      <main className="mx-auto max-w-lg px-5">
        {/* Score Formula Note */}
        <motion.div
          className="mt-4 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="text-xs leading-relaxed text-muted-foreground">
            Cada métrica tiene un peso diferente en tu score final. Mejorá las áreas en rojo y amarillo para subir puntos.
          </p>
        </motion.div>

        {/* Metrics */}
        <div className="mt-5 flex flex-col gap-3">
          {drivingMetrics.map((metric, i) => {
            const status = statusColors[metric.status];
            return (
              <motion.div
                key={metric.id}
                className="rounded-xl border border-border bg-card p-4"
                style={{ boxShadow: "var(--shadow-card)" }}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground">{metric.label}</h3>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${status.bg} ${status.text}`}>
                        {status.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{metric.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-xl font-bold text-foreground">{metric.value}</span>
                    <span className="ml-1 text-xs text-muted-foreground">{metric.unit}</span>
                  </div>
                </div>

                {/* Weight & Impact */}
                <div className="mt-3 flex items-center gap-4 border-t border-border pt-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-muted-foreground">Peso:</span>
                    <span className="text-xs font-semibold text-foreground">{metric.weight}%</span>
                  </div>
                  {metric.impact !== 0 && (
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-muted-foreground">Impacto:</span>
                      <span className={`text-xs font-semibold ${metric.impact < 0 ? "text-danger" : "text-success"}`}>
                        {metric.impact > 0 ? "+" : ""}{metric.impact.toFixed(1)} pts
                      </span>
                    </div>
                  )}
                  {/* Weight bar */}
                  <div className="ml-auto h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className={`h-full rounded-full ${
                        metric.status === "good" ? "bg-success" :
                        metric.status === "warning" ? "bg-warning" : "bg-danger"
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${100 - Math.abs(metric.impact) * 3}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.06 }}
                    />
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

export default Breakdown;
