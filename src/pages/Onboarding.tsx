import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Shield, BarChart3, Gift } from "lucide-react";

const slides = [
  {
    icon: Shield,
    title: "Tu forma de manejar puede ahorrarte dinero",
    description: "Conducí mejor, pagá menos. Así de simple.",
  },
  {
    icon: BarChart3,
    title: "Analizamos tu conducción en tiempo real",
    description: "Velocidad, frenado, aceleración y más. Todo medido para vos.",
  },
  {
    icon: Gift,
    title: "Solo premiamos, nunca castigamos",
    description: "Tu score solo te da beneficios. Sin penalizaciones.",
  },
];

const Onboarding = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const next = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      navigate("/login");
    }
  };

  const skip = () => navigate("/login");

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Skip */}
      <div className="flex justify-end p-5">
        <button onClick={skip} className="text-sm font-medium text-muted-foreground">
          Saltar
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10 glow-blue">
              {(() => {
                const Icon = slides[current].icon;
                return <Icon className="h-12 w-12 text-primary" />;
              })()}
            </div>
            <h1 className="mb-4 max-w-xs font-display text-2xl font-bold leading-tight text-foreground">
              {slides[current].title}
            </h1>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {slides[current].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicators + Button */}
      <div className="flex flex-col items-center gap-8 px-8 pb-12">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-primary" : "w-1.5 bg-muted"
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="flex w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-primary py-4 font-display text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]"
          style={{ boxShadow: "var(--shadow-glow-blue)" }}
        >
          {current === slides.length - 1 ? "Comenzar" : "Siguiente"}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
