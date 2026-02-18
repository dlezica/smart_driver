// Demo data for DriveScore MVP
export interface DemoUser {
  name: string;
  email: string;
  vehicle: string;
  policyType: string;
  level: "bronce" | "plata" | "oro" | "elite";
  score: number;
  previousScore: number;
}

export interface DrivingMetric {
  id: string;
  label: string;
  value: number;
  unit: string;
  status: "good" | "warning" | "danger";
  weight: number;
  impact: number;
  description: string;
}

export interface MonthlyScore {
  month: string;
  score: number;
  label: string;
}

export interface TripEvent {
  id: string;
  type: "speed" | "brake" | "acceleration" | "turn";
  lat: number;
  lng: number;
  description: string;
  time: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  discount: string;
  icon: string;
  requiredLevel: "bronce" | "plata" | "oro" | "elite";
  available: boolean;
}

export const demoUser: DemoUser = {
  name: "Diego Martínez",
  email: "diego@drivescore.com",
  vehicle: "Toyota Corolla 2022",
  policyType: "Todo Riesgo",
  level: "oro",
  score: 82,
  previousScore: 74,
};

export const drivingMetrics: DrivingMetric[] = [
  {
    id: "km",
    label: "Kilómetros recorridos",
    value: 1248,
    unit: "km",
    status: "good",
    weight: 10,
    impact: 0,
    description: "Distancia total este mes",
  },
  {
    id: "speed",
    label: "Excesos de velocidad",
    value: 12,
    unit: "eventos",
    status: "warning",
    weight: 25,
    impact: -14.4,
    description: "Veces que superaste el límite",
  },
  {
    id: "brake",
    label: "Frenadas bruscas",
    value: 8,
    unit: "eventos",
    status: "warning",
    weight: 20,
    impact: -6.4,
    description: "Frenadas superiores a 0.4g",
  },
  {
    id: "accel",
    label: "Aceleraciones bruscas",
    value: 15,
    unit: "eventos",
    status: "danger",
    weight: 15,
    impact: -7.5,
    description: "Aceleraciones superiores a 0.3g",
  },
  {
    id: "turn",
    label: "Giros bruscos",
    value: 6,
    unit: "eventos",
    status: "good",
    weight: 10,
    impact: -1.8,
    description: "Giros superiores a 0.3g lateral",
  },
  {
    id: "night",
    label: "Conducción nocturna",
    value: 18,
    unit: "%",
    status: "warning",
    weight: 20,
    impact: -3.6,
    description: "Entre 23:00 y 05:00 hs",
  },
];

export const monthlyScores: MonthlyScore[] = [
  { month: "Mar", score: 62, label: "Malo" },
  { month: "Abr", score: 70, label: "Bueno" },
  { month: "May", score: 78, label: "Bueno" },
  { month: "Jun", score: 82, label: "Muy Bueno" },
  { month: "Jul", score: 85, label: "Muy Bueno" },
  { month: "Ago", score: 82, label: "Muy Bueno" },
];

export const tripEvents: TripEvent[] = [
  { id: "1", type: "speed", lat: -34.6037, lng: -58.3816, description: "Exceso en Av. Libertador", time: "14:32" },
  { id: "2", type: "brake", lat: -34.6118, lng: -58.3960, description: "Frenada en Av. Corrientes", time: "15:10" },
  { id: "3", type: "acceleration", lat: -34.5875, lng: -58.3974, description: "Aceleración en Av. del Libertador", time: "16:45" },
  { id: "4", type: "speed", lat: -34.6158, lng: -58.4333, description: "Exceso en Av. Rivadavia", time: "17:20" },
  { id: "5", type: "turn", lat: -34.6083, lng: -58.3712, description: "Giro brusco en Retiro", time: "18:05" },
];

export const benefits: Benefit[] = [
  {
    id: "1",
    title: "Descuento en Póliza",
    description: "Renovás tu seguro con descuento directo",
    discount: "10%",
    icon: "shield",
    requiredLevel: "oro",
    available: true,
  },
  {
    id: "2",
    title: "Service Bonificado",
    description: "En talleres oficiales adheridos",
    discount: "5%",
    icon: "wrench",
    requiredLevel: "plata",
    available: true,
  },
  {
    id: "3",
    title: "Combustible",
    description: "Descuento en estaciones de servicio",
    discount: "3%",
    icon: "fuel",
    requiredLevel: "oro",
    available: true,
  },
  {
    id: "4",
    title: "Taller Mecánico",
    description: "Reparaciones con precio preferencial",
    discount: "8%",
    icon: "car",
    requiredLevel: "elite",
    available: false,
  },
];

export const levelThresholds = {
  bronce: { min: 0, max: 49, next: "plata", pointsNeeded: 50 },
  plata: { min: 50, max: 69, next: "oro", pointsNeeded: 70 },
  oro: { min: 70, max: 89, next: "elite", pointsNeeded: 90 },
  elite: { min: 90, max: 100, next: null, pointsNeeded: 100 },
};

export const getScoreCategory = (score: number) => {
  if (score >= 90) return { label: "Elite", color: "var(--score-elite)" };
  if (score >= 75) return { label: "Muy Bueno", color: "var(--score-muy-bueno)" };
  if (score >= 60) return { label: "Bueno", color: "var(--score-bueno)" };
  if (score >= 40) return { label: "Malo", color: "var(--score-malo)" };
  return { label: "Muy Malo", color: "var(--score-muy-malo)" };
};

export const getLevel = (score: number): "bronce" | "plata" | "oro" | "elite" => {
  if (score >= 90) return "elite";
  if (score >= 70) return "oro";
  if (score >= 50) return "plata";
  return "bronce";
};

export const getLevelColor = (level: string) => {
  switch (level) {
    case "elite": return "var(--level-elite)";
    case "oro": return "var(--level-oro)";
    case "plata": return "var(--level-plata)";
    default: return "var(--level-bronce)";
  }
};
