import { motion } from "framer-motion";
import { ArrowLeft, Car, Shield, Mail, Award, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import { demoUser, getLevel, getLevelColor } from "@/lib/demoData";

const Profile = () => {
  const navigate = useNavigate();
  const level = getLevel(demoUser.score);

  const items = [
    { label: "Vehículo", value: demoUser.vehicle, icon: Car },
    { label: "Póliza", value: demoUser.policyType, icon: Shield },
    { label: "Email", value: demoUser.email, icon: Mail },
    { label: "Nivel", value: level.charAt(0).toUpperCase() + level.slice(1), icon: Award },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="flex items-center gap-3 px-5 pb-2 pt-5">
        <button onClick={() => navigate("/dashboard")} className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary">
          <ArrowLeft className="h-4 w-4 text-foreground" />
        </button>
        <h1 className="font-display text-lg font-bold text-foreground">Perfil</h1>
      </header>

      <main className="mx-auto max-w-lg px-5">
        {/* Avatar & Name */}
        <motion.div
          className="mt-6 flex flex-col items-center"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            className="flex h-20 w-20 items-center justify-center rounded-3xl border-2"
            style={{
              borderColor: `hsl(${getLevelColor(level)})`,
              backgroundColor: `hsl(${getLevelColor(level)} / 0.1)`,
            }}
          >
            <span className="font-display text-2xl font-bold" style={{ color: `hsl(${getLevelColor(level)})` }}>
              {demoUser.name.split(" ").map((n) => n[0]).join("")}
            </span>
          </div>
          <h2 className="mt-3 font-display text-xl font-bold text-foreground">{demoUser.name}</h2>
          <div
            className="mt-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize"
            style={{
              backgroundColor: `hsl(${getLevelColor(level)} / 0.12)`,
              color: `hsl(${getLevelColor(level)})`,
            }}
          >
            Nivel {level}
          </div>
        </motion.div>

        {/* Info Cards */}
        <div className="mt-8 flex flex-col gap-2">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              className="flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3.5"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.06 }}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary">
                <item.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-muted-foreground">{item.label}</p>
                <p className="text-sm font-medium text-foreground">{item.value}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </motion.div>
          ))}
        </div>

        {/* Benefit Status */}
        <motion.div
          className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-xs font-semibold text-foreground">Estado del Beneficio</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Con tu nivel <span className="font-semibold capitalize text-primary">{level}</span> accedés al 10% de descuento en tu próxima renovación de póliza.
          </p>
        </motion.div>

        {/* Logout */}
        <button
          onClick={() => navigate("/")}
          className="mt-6 w-full rounded-xl bg-secondary py-3 text-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Cerrar Sesión
        </button>
      </main>

      <BottomNav />
    </div>
  );
};

export default Profile;
