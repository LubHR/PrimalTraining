export interface GymClass {
  id: string;
  name: string;
  category: "strength" | "cardio" | "crossfit" | "coaching";
  price: number;
  trainer: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  schedule: string;
  description: string;
  image: string;
}

export const gymClasses: GymClass[] = [
  {
    id: "weight",
    name: "Power Strength Training",
    category: "strength",
    price: 25,
    trainer: "Alex Rivera",
    duration: "50 Min",
    difficulty: "Intermediate",
    schedule: "Mon - Wed - Fri",
    description: "Focus on progressive overload, compound lifting techniques, and building raw strength under professional supervision.",
    image: "/images/classes/weight.png",
  },
  {
    id: "cardio",
    name: "High Stamina Cardio",
    category: "cardio",
    price: 20,
    trainer: "Sarah Jenkins",
    duration: "45 Min",
    difficulty: "Beginner",
    schedule: "Tue - Thu",
    description: "High-intensity cardiovascular circuit training designed to boost lung capacity, melt fat, and improve muscular endurance.",
    image: "/images/classes/cardio.png",
  },
  {
    id: "crossfit",
    name: "Elite CrossFit Box",
    category: "crossfit",
    price: 30,
    trainer: "Michael Chang",
    duration: "60 Min",
    difficulty: "Advanced",
    schedule: "Mon - Wed - Fri",
    description: "Combine heavy olympic lifts, gymnastics, and high-intensity metabolic conditioning in a competitive community atmosphere.",
    image: "/images/classes/crossfit.png",
  },
  {
    id: "coaching",
    name: "1-on-1 Personal Coaching",
    category: "coaching",
    price: 50,
    trainer: "Alex Rivera",
    duration: "60 Min",
    difficulty: "All Levels",
    schedule: "Flexible Booking",
    description: "Receive a customized routine tailored specifically to your body type, posture, performance goals, and injury history.",
    image: "/images/classes/coaching.png",
  },
];
