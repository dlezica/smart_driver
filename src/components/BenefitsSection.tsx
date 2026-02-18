import { motion } from "framer-motion";
import { Gift, Percent, Wrench, Shield } from "lucide-react";

const benefits = [
  {
    icon: Percent,
    title: "Descuento en Póliza",
    description: "Hasta 20% de descuento en tu seguro por ser buen conductor",
    tier: "Muy Bueno",
  },
  {
    icon: Wrench,
    title: "Service Gratis",
    description: "Descuentos en talleres asociados para mantenimiento",
    tier: "Bueno",
  },
  {
    icon: Gift,
    title: "Beneficios Exclusivos",
    description: "Accedé a promociones y sorteos por tu buen manejo",
    tier: "Bueno",
  },
  {
    icon: Shield,
    title: "Cobertura Premium",
    description: "Mejorá tu cobertura sin costo adicional",
    tier: "Muy Bueno",
  },
];

const BenefitsSection = () => {
  return (
    <section className="mt-8">
      <h2 className="mb-4 font-display text-lg font-semibold text-foreground">
        Tus Beneficios
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {benefits.map((benefit, i) => (
          <motion.div
            key={benefit.title}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <benefit.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">{benefit.title}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">{benefit.description}</p>
              <span className="mt-1.5 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                Nivel: {benefit.tier}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BenefitsSection;
