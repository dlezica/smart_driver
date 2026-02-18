import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const months = [
  { name: "Oct", score: 45, label: "Malo" },
  { name: "Nov", score: 58, label: "Malo" },
  { name: "Dic", score: 65, label: "Bueno" },
  { name: "Ene", score: 72, label: "Bueno" },
  { name: "Feb", score: 78, label: "Bueno" },
];

const getColor = (score: number) => {
  if (score >= 80) return "bg-score-excellent";
  if (score >= 60) return "bg-score-good";
  if (score >= 40) return "bg-score-fair";
  return "bg-score-poor";
};

const MonthlyProgress = () => {
  const current = months[months.length - 1];
  const previous = months[months.length - 2];
  const diff = current.score - previous.score;

  return (
    <section className="mt-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-foreground">
          Progreso Mensual
        </h2>
        <div className="flex items-center gap-1.5 text-xs">
          {diff > 0 ? (
            <TrendingUp className="h-3.5 w-3.5 text-success" />
          ) : diff < 0 ? (
            <TrendingDown className="h-3.5 w-3.5 text-danger" />
          ) : (
            <Minus className="h-3.5 w-3.5 text-muted-foreground" />
          )}
          <span className={diff > 0 ? "text-success" : diff < 0 ? "text-danger" : "text-muted-foreground"}>
            {diff > 0 ? "+" : ""}{diff} pts
          </span>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-card p-5" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="flex items-end justify-between gap-3">
          {months.map((month, i) => (
            <div key={month.name} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-[10px] font-medium text-muted-foreground">{month.score}</span>
              <div className="relative h-28 w-full overflow-hidden rounded-md bg-muted">
                <motion.div
                  className={`absolute bottom-0 w-full rounded-md ${getColor(month.score)}`}
                  initial={{ height: 0 }}
                  animate={{ height: `${month.score}%` }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                  style={{ opacity: i === months.length - 1 ? 1 : 0.6 }}
                />
              </div>
              <span className="text-xs font-medium text-muted-foreground">{month.name}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          ¡Seguí así! Necesitás llegar a <span className="font-semibold text-primary">80 pts</span> para el descuento del 10%
        </p>
      </div>
    </section>
  );
};

export default MonthlyProgress;
