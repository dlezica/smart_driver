import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, AlertTriangle, Phone, X, ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";

type CrashState = "idle" | "detecting" | "countdown" | "calling" | "cancelled";

const CrashDetection = () => {
  const navigate = useNavigate();
  const [state, setState] = useState<CrashState>("idle");
  const [countdown, setCountdown] = useState(10);

  const startSimulation = () => {
    setState("detecting");
    setTimeout(() => {
      setState("countdown");
      setCountdown(10);
    }, 1500);
  };

  const cancel = useCallback(() => {
    setState("cancelled");
    setTimeout(() => setState("idle"), 2000);
  }, []);

  const reset = () => {
    setState("idle");
    setCountdown(10);
  };

  useEffect(() => {
    if (state !== "countdown") return;
    if (countdown <= 0) {
      setState("calling");
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [state, countdown]);

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center gap-3 px-5 pb-2 pt-5">
        <button onClick={() => navigate("/dashboard")} className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary">
          <ArrowLeft className="h-4 w-4 text-foreground" />
        </button>
        <h1 className="font-display text-lg font-bold text-foreground">Crash Detection</h1>
      </header>

      <main className="mx-auto flex max-w-lg flex-col items-center px-5 pt-10">
        <AnimatePresence mode="wait">
          {state === "idle" && (
            <motion.div
              key="idle"
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-destructive/10">
                <ShieldAlert className="h-12 w-12 text-destructive" />
              </div>
              <h2 className="mb-2 font-display text-xl font-bold text-foreground">Detección de Colisiones</h2>
              <p className="mb-8 max-w-xs text-sm text-muted-foreground">
                En caso de impacto fuerte, se contactará automáticamente a tu aseguradora o al 911.
              </p>
              <div className="mb-4 flex items-center gap-2 rounded-full bg-success/10 px-4 py-2">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse-glow" />
                <span className="text-xs font-semibold text-success">Sistema Activo</span>
              </div>
              <button
                onClick={startSimulation}
                className="mt-6 rounded-2xl border-2 border-destructive/30 bg-destructive/5 px-8 py-4 font-display text-sm font-semibold text-destructive transition-all hover:bg-destructive/10 active:scale-95"
              >
                Simular Accidente
              </button>
              <p className="mt-2 text-[10px] text-muted-foreground">Solo para demostración</p>
            </motion.div>
          )}

          {state === "detecting" && (
            <motion.div
              key="detecting"
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-destructive/20 animate-pulse-glow">
                <AlertTriangle className="h-14 w-14 text-destructive" />
              </div>
              <h2 className="font-display text-xl font-bold text-destructive">Impacto Detectado</h2>
              <p className="mt-2 text-sm text-muted-foreground">Analizando severidad...</p>
            </motion.div>
          )}

          {state === "countdown" && (
            <motion.div
              key="countdown"
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="relative mb-6 flex h-32 w-32 items-center justify-center">
                <svg className="absolute inset-0" width="128" height="128">
                  <circle cx="64" cy="64" r="58" fill="none" stroke="hsl(var(--muted))" strokeWidth="4" />
                  <motion.circle
                    cx="64" cy="64" r="58"
                    fill="none"
                    stroke="hsl(var(--destructive))"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 58}
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 58 }}
                    transition={{ duration: 10, ease: "linear" }}
                    className="-rotate-90 origin-center"
                    style={{ filter: "drop-shadow(0 0 8px hsl(var(--destructive) / 0.5))" }}
                  />
                </svg>
                <span className="font-display text-4xl font-bold text-destructive">{countdown}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-foreground">¿Estás bien?</h2>
              <p className="mt-1 mb-8 text-sm text-muted-foreground">
                Contactando aseguradora en {countdown}s
              </p>
              <button
                onClick={cancel}
                className="flex items-center gap-2 rounded-2xl bg-secondary px-8 py-4 font-display text-sm font-semibold text-foreground transition-all active:scale-95"
              >
                <X className="h-4 w-4" />
                Estoy bien, cancelar
              </button>
            </motion.div>
          )}

          {state === "calling" && (
            <motion.div
              key="calling"
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10 glow-blue animate-pulse-glow">
                <Phone className="h-12 w-12 text-primary" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Contactando Aseguradora...</h2>
              <p className="mt-2 mb-8 max-w-xs text-sm text-muted-foreground">
                Se está enviando tu ubicación y datos del impacto a tu compañía de seguros.
              </p>
              <button
                onClick={reset}
                className="rounded-xl bg-secondary px-6 py-3 text-sm font-medium text-muted-foreground"
              >
                Reiniciar Demo
              </button>
            </motion.div>
          )}

          {state === "cancelled" && (
            <motion.div
              key="cancelled"
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-success/10 glow-green">
                <ShieldAlert className="h-12 w-12 text-success" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">¡Qué bueno que estás bien!</h2>
              <p className="mt-2 text-sm text-muted-foreground">Alerta cancelada correctamente.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default CrashDetection;
