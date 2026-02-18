import { motion } from "framer-motion";

interface ScoreGaugeProps {
  score: number;
  size?: number;
}

const getScoreColor = (score: number) => {
  if (score >= 90) return "var(--score-elite)";
  if (score >= 75) return "var(--score-muy-bueno)";
  if (score >= 60) return "var(--score-bueno)";
  if (score >= 40) return "var(--score-malo)";
  return "var(--score-muy-malo)";
};

const getScoreLabel = (score: number) => {
  if (score >= 90) return "Elite";
  if (score >= 75) return "Muy Bueno";
  if (score >= 60) return "Bueno";
  if (score >= 40) return "Malo";
  return "Muy Malo";
};

const ScoreGauge = ({ score, size = 200 }: ScoreGaugeProps) => {
  const strokeWidth = size * 0.055;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75; // 270 degrees
  const progress = (score / 100) * arcLength;
  const colorHsl = getScoreColor(score);
  const category = getScoreLabel(score);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="rotate-[135deg]">
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          strokeDasharray={`${arcLength} ${circumference}`}
          strokeLinecap="round"
        />
        {/* Score arc */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`hsl(${colorHsl})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circumference}`}
          initial={{ strokeDashoffset: arcLength }}
          animate={{ strokeDashoffset: arcLength - progress }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          style={{
            filter: `drop-shadow(0 0 12px hsl(${colorHsl} / 0.5))`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="font-display text-5xl font-bold"
          style={{ color: `hsl(${colorHsl})` }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8, type: "spring" }}
        >
          {score}
        </motion.span>
        <motion.span
          className="mt-0.5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {category}
        </motion.span>
      </div>
    </div>
  );
};

export default ScoreGauge;
