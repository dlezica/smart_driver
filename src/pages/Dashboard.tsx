import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { TrendingUp, ChevronRight, AlertTriangle, Trophy, BarChart3, Shield } from "lucide-react";
import ScoreGauge from "@/components/ScoreGauge";
import BottomNav from "@/components/BottomNav";
import { demoUser, drivingMetrics, getLevel, getLevelColor, levelThresholds } from "@/lib/demoData";

const Dashboard = () => {
  const navigate = useNavigate();
  const scoreDiff = demoUser.score - demoUser.previousScore;
  const level = getLevel(demoUser.score);
  const levelInfo = levelThresholds[level];
  const progressToNext = levelInfo.next
    ? ((demoUser.score - levelInfo.min) / (levelInfo.pointsNeeded - levelInfo.min)) * 100
    : 100;

  const quickMetrics = drivingMetrics.filter((m) => m.id !== "km").slice(0, 3);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="px-5 pb-2 pt-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Hola,</p>
            <h1 className="font-display text-lg font-bold text-foreground">{demoUser.name.split(" ")[0]}</h1>
          </div>
          <button
            onClick={() => navigate("/crash")}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10"
          >
            <AlertTriangle className="h-5 w-5 text-destructive" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-5">
        {/* Score Card */}
        <motion.div
          className="mt-4 flex flex-col items-center rounded-2xl border border-border bg-card p-6"
          style={{ boxShadow: "var(--shadow-card)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Tu Score
          </p>
          <ScoreGauge score={demoUser.score} size={190} />

          <div className="mt-2 flex items-center gap-4">
            {/* Level badge */}
            <div
              className="flex items-center gap-1.5 rounded-full px-3 py-1"
              style={{
                backgroundColor: `hsl(${getLevelColor(level)} / 0.12)`,
                color: `hsl(${getLevelColor(level)})`,
              }}
            >
              <Trophy className="h-3.5 w-3.5" />
              <span className="text-xs font-semibold capitalize">{level}</span>
            </div>

            {/* Variation */}
            <div className={`flex items-center gap-1 text-xs font-semibold ${scoreDiff >= 0 ? "text-success" : "text-danger"}`}>
              <TrendingUp className="h-3.5 w-3.5" />
              <span>{scoreDiff >= 0 ? "+" : ""}{scoreDiff}% vs mes anterior</span>
            </div>
          </div>
        </motion.div>

        {/* Level Progress */}
        {levelInfo.next && (
          <motion.div
            className="mt-4 rounded-2xl border border-border bg-card p-4"
            style={{ boxShadow: "var(--shadow-card)" }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Progreso a {levelInfo.next}</span>
              <span className="text-xs font-bold text-foreground">{demoUser.score} / {levelInfo.pointsNeeded}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full rounded-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progressToNext, 100)}%` }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              />
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">
              Necesitás <span className="font-semibold text-primary">{levelInfo.pointsNeeded - demoUser.score} puntos</span> más para subir a{" "}
              <span className="capitalize font-semibold">{levelInfo.next}</span>
            </p>
          </motion.div>
        )}

        {/* Quick Metrics */}
        <motion.div
          className="mt-4"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <button
            onClick={() => navigate("/breakdown")}
            className="mb-3 flex w-full items-center justify-between"
          >
            <h2 className="font-display text-sm font-semibold text-foreground">Resumen de Conducción</h2>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
          <div className="grid grid-cols-3 gap-3">
            {quickMetrics.map((m, i) => (
              <motion.div
                key={m.id}
                className="rounded-xl border border-border bg-card p-3 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
              >
                <span className={`text-lg font-bold font-display ${
                  m.status === "good" ? "text-success" :
                  m.status === "warning" ? "text-warning" : "text-danger"
                }`}>
                  {m.value}
                </span>
                <p className="mt-0.5 text-[10px] text-muted-foreground leading-tight">{m.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="mt-5 grid grid-cols-2 gap-3"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <button
            onClick={() => navigate("/history")}
            className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <BarChart3 className="h-4 w-4 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-foreground">Historial</p>
              <p className="text-[10px] text-muted-foreground">6 meses</p>
            </div>
          </button>
          <button
            onClick={() => navigate("/crash")}
            className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-destructive/30"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
              <Shield className="h-4 w-4 text-destructive" />
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-foreground">Crash Detect</p>
              <p className="text-[10px] text-muted-foreground">Activo</p>
            </div>
          </button>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Dashboard;
