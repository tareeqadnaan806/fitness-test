import {
  Activity,
  Apple,
  Dumbbell,
  Flame,
  Globe2,
  HeartPulse,
  Link,
  Medal,
  MessageCircle,
  MoveUpRight,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 5000, suffix: "+", label: "Members" },
  { value: 120, suffix: "+", label: "Trainers" },
  { value: 50, suffix: "+", label: "Programs" },
  { value: 12, suffix: "", label: "Years Experience" },
];

export const programs = [
  {
    name: "Strength Training",
    icon: Dumbbell,
    description: "Progressive overload systems for lean muscle, power, and resilient movement.",
  },
  {
    name: "Fat Loss",
    icon: Flame,
    description: "High-output programming paired with habits that make results sustainable.",
  },
  {
    name: "Cardio",
    icon: HeartPulse,
    description: "Conditioning blocks built for endurance, speed, and better recovery.",
  },
  {
    name: "Bodybuilding",
    icon: Medal,
    description: "Hypertrophy plans designed around volume, tempo, symmetry, and precision.",
  },
  {
    name: "Yoga",
    icon: Activity,
    description: "Mobility, breathwork, and control sessions for better range and balance.",
  },
  {
    name: "CrossFit",
    icon: Zap,
    description: "Technique-led functional workouts for athletic capacity and intensity.",
  },
];

export const checklist = [
  "Certified Trainers",
  "Personalized Plans",
  "Nutrition Guidance",
  "Modern Equipment",
  "Flexible Timings",
  "Community Support",
];

export const trainers = [
  {
    name: "Maya Stone",
    specialty: "Strength Coach",
    experience: "9 years",
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80",
    socials: [Globe2, MessageCircle, Link],
  },
  {
    name: "Leo Grant",
    specialty: "Performance Trainer",
    experience: "11 years",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80",
    socials: [Globe2, MessageCircle, Link],
  },
  {
    name: "Ava Brooks",
    specialty: "Yoga & Mobility",
    experience: "7 years",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
    socials: [Globe2, MessageCircle, Link],
  },
];

export const prices = [
  {
    name: "Basic",
    price: "$39",
    features: ["Gym access", "2 group classes", "Starter assessment", "Locker room access"],
  },
  {
    name: "Pro",
    price: "$79",
    featured: true,
    features: ["Unlimited classes", "Monthly coaching", "Nutrition guide", "Progress tracking"],
  },
  {
    name: "Elite",
    price: "$149",
    features: ["Personal trainer", "Custom program", "Recovery sessions", "Priority booking"],
  },
];

export const testimonials = [
  {
    name: "Jordan Lee",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    review:
      "The programming is precise and the coaches know when to push. I dropped fat without losing strength.",
    rating: 5,
  },
  {
    name: "Priya Shah",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    review:
      "Every session feels premium, focused, and measurable. The community keeps me consistent.",
    rating: 5,
  },
  {
    name: "Marcus Bell",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    review:
      "I joined for conditioning and stayed for the coaching quality. Best gym experience I have had.",
    rating: 5,
  },
];

export const gallery = [
  {
    src: "https://images.unsplash.com/photo-1534368420009-621bfab424a8?auto=format&fit=crop&w=900&q=80",
    alt: "Athlete lifting dumbbells",
    height: "h-80",
  },
  {
    src: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80",
    alt: "Trainer coaching in gym",
    height: "h-96",
  },
  {
    src: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=80",
    alt: "Boxing conditioning workout",
    height: "h-72",
  },
  {
    src: "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=900&q=80",
    alt: "Group fitness training",
    height: "h-96",
  },
  {
    src: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80",
    alt: "Strength training rack",
    height: "h-72",
  },
  {
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=80",
    alt: "Modern gym interior",
    height: "h-80",
  },
];

export const faqs = [
  {
    question: "Do I need experience before joining?",
    answer:
      "No. Every member starts with an assessment, then receives a plan that matches current fitness, goals, and schedule.",
  },
  {
    question: "Can I switch programs later?",
    answer:
      "Yes. Coaches review your progress monthly and can move you between strength, conditioning, fat loss, or mobility plans.",
  },
  {
    question: "Are nutrition plans included?",
    answer:
      "Pro and Elite memberships include nutrition guidance. Basic members can add nutrition coaching at any time.",
  },
  {
    question: "What should I bring to my first session?",
    answer:
      "Bring training shoes, a water bottle, and comfortable workout clothes. We provide equipment, towels, and lockers.",
  },
];

export const benefits = [
  { icon: ShieldCheck, label: "Coach-led technique checks" },
  { icon: Apple, label: "Simple nutrition systems" },
  { icon: Users, label: "Small group energy" },
  { icon: MoveUpRight, label: "Measurable progression" },
];

export const heroImage =
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=90";

export const chooseImage =
  "https://images.unsplash.com/photo-1517964603305-11c0f6f66012?auto=format&fit=crop&w=1400&q=85";
