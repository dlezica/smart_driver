import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Area, AreaChart } from "recharts";
import BottomNav from "@/components/BottomNav";
import { monthlyScores, getScoreCategory } from "@/lib/demoData";

const History = () => {
  const navigate = useNavigate();

  const chartData = monthlyScores.map((m) => ({
    ...m,
    color: getScoreCategory(m.score).color,
  }));

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="flex items-center gap-3 px-5 pb-2 pt-5">
        <button onClick={() => navigate("/dashboard")} className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary">
          <ArrowLeft className="h-4 w-4 text-foreground" />
        </button>
        <h1 className="font-display text-lg font-bold text-foreground">Historial Mensual</h1>
      </header>

      <main className="mx-auto max-w-lg px-5">
        {/* Chart */}
        <motion.div
          className="mt-4 rounded-2xl border border-border bg-card p-5"
          style={{ boxShadow: "var(--shadow-card)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="mb-4 text-xs font-medium text-muted-foreground">Score últimos 6 meses</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(215, 15%, 50%)", fontSize: 11 }}
                />
                <YAxis
                  domain={[40, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(215, 15%, 50%)", fontSize: 11 }}
                  width={30}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(225, 20%, 8%)",
                    border: "1px solid hsl(225, 15%, 14%)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "hsl(210, 20%, 93%)",
                  }}
                  formatter={(value: number) => [`${value} pts`, "Score"]}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="hsl(217, 91%, 60%)"
                  strokeWidth={2.5}
                  fill="url(#scoreGradient)"
                  dot={{
                    fill: "hsl(217, 91%, 60%)",
                    stroke: "hsl(225, 20%, 8%)",
                    strokeWidth: 2,
                    r: 5,
                  }}
                  activeDot={{
                    r: 7,
                    fill: "hsl(217, 91%, 60%)",
                    stroke: "hsl(225, 20%, 8%)",
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Monthly List */}
        <div className="mt-5 flex flex-col gap-2">
          {[...monthlyScores].reverse().map((m, i) => {
            const cat = getScoreCategory(m.score);
            return (
              <motion.div
                key={m.month}
                className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
              >
                <span className="text-sm font-medium text-foreground">{m.month} 2025</span>
                <div className="flex items-center gap-3">
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      backgroundColor: `hsl(${cat.color} / 0.12)`,
                      color: `hsl(${cat.color})`,
                    }}
                  >
                    {cat.label}
                  </span>
                  <span className="font-display text-lg font-bold text-foreground">{m.score}</span>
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

export default History;
