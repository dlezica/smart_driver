import { motion } from "framer-motion";
import { ArrowLeft, AlertCircle, Navigation, Zap, CornerDownRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import { tripEvents } from "@/lib/demoData";

const eventIcons = {
  speed: { icon: Navigation, color: "text-danger", bg: "bg-danger/10" },
  brake: { icon: AlertCircle, color: "text-warning", bg: "bg-warning/10" },
  acceleration: { icon: Zap, color: "text-warning", bg: "bg-warning/10" },
  turn: { icon: CornerDownRight, color: "text-primary", bg: "bg-primary/10" },
};

const DrivingMap = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="flex items-center gap-3 px-5 pb-2 pt-5">
        <button onClick={() => navigate("/dashboard")} className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary">
          <ArrowLeft className="h-4 w-4 text-foreground" />
        </button>
        <h1 className="font-display text-lg font-bold text-foreground">Mapa de Conducción</h1>
      </header>

      <main className="mx-auto max-w-lg px-5">
        {/* Simulated Map */}
        <motion.div
          className="relative mt-4 overflow-hidden rounded-2xl border border-border"
          style={{ boxShadow: "var(--shadow-card)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="relative h-64 bg-secondary">
            {/* Simulated map grid */}
            <div className="absolute inset-0 opacity-20">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={`h-${i}`}
                  className="absolute h-px w-full bg-muted-foreground"
                  style={{ top: `${(i + 1) * 12.5}%` }}
                />
              ))}
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={`v-${i}`}
                  className="absolute h-full w-px bg-muted-foreground"
                  style={{ left: `${(i + 1) * 12.5}%` }}
                />
              ))}
            </div>

            {/* Simulated route path */}
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 256">
              <motion.path
                d="M 50 200 Q 100 150 150 130 Q 200 110 220 80 Q 240 50 280 70 Q 320 90 350 60"
                fill="none"
                stroke="hsl(217, 91%, 60%)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                style={{ filter: "drop-shadow(0 0 6px hsl(217 91% 60% / 0.4))" }}
              />
            </svg>

            {/* Event markers */}
            {tripEvents.map((event, i) => {
              const x = 15 + i * 17;
              const y = 20 + (i % 3) * 25;
              const config = eventIcons[event.type];
              const Icon = config.icon;
              return (
                <motion.div
                  key={event.id}
                  className={`absolute flex h-7 w-7 items-center justify-center rounded-full ${config.bg}`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1.5 + i * 0.15, type: "spring" }}
                >
                  <Icon className={`h-3.5 w-3.5 ${config.color}`} />
                </motion.div>
              );
            })}

            <div className="absolute bottom-3 left-3 rounded-lg bg-background/80 px-3 py-1.5 backdrop-blur-sm">
              <p className="text-[10px] font-medium text-muted-foreground">Buenos Aires, CABA</p>
            </div>
          </div>
        </motion.div>

        {/* Events List */}
        <h2 className="mb-3 mt-6 font-display text-sm font-semibold text-foreground">Eventos del Trayecto</h2>
        <div className="flex flex-col gap-2">
          {tripEvents.map((event, i) => {
            const config = eventIcons[event.type];
            const Icon = config.icon;
            return (
              <motion.div
                key={event.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.06 }}
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${config.bg}`}>
                  <Icon className={`h-4 w-4 ${config.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-foreground">{event.description}</p>
                  <p className="text-[10px] text-muted-foreground">{event.time} hs</p>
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

export default DrivingMap;
