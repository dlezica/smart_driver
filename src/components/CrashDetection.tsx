import { motion } from "framer-motion";
import { AlertTriangle, Phone, Shield } from "lucide-react";

const CrashDetection = () => {
  return (
    <motion.section
      className="mt-8 overflow-hidden rounded-xl border border-destructive/20 bg-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="flex items-center gap-3 border-b border-destructive/10 bg-destructive/5 px-5 py-3">
        <AlertTriangle className="h-4 w-4 text-destructive" />
        <h2 className="font-display text-sm font-semibold text-foreground">
          Crash Detection
        </h2>
        <span className="ml-auto rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
          Activo
        </span>
      </div>
      <div className="flex items-center gap-5 p-5">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-destructive/10">
          <Shield className="h-7 w-7 text-destructive" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-foreground">
            Detección automática de colisiones
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            En caso de impacto fuerte, se contactará automáticamente a tu aseguradora o al 911.
          </p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary">
          <Phone className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </motion.section>
  );
};

export default CrashDetection;
