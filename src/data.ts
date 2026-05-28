import { 
  Building2, 
  Lightbulb, 
  Target, 
  Users, 
  Award, 
  BookOpen, 
  Rocket, 
  FileCheck,
  Zap,
  Flame,
  Globe,
  Calendar,
  MapPin,
  Clock,
  ShieldAlert,
  GraduationCap,
  Sparkles,
  Search,
  CheckCircle2
} from 'lucide-react';

export interface Milestone {
  time: string;
  activity: string;
  day: 'Saturday' | 'Sunday';
}

export interface Stat {
  value: string;
  label: string;
}

export interface Sponsor {
  name: string;
  category: 'title' | 'powered-by' | 'co-powered' | 'normal';
  logoPlaceholder: string;
}

export interface Partner {
  name: string;
  logoPlaceholder: string;
}

export const stats: Stat[] = [
  { value: "12,000+", label: "Community Members Nationwide" },
  { value: "500+", label: "Events & Workshops Hosted" },
  { value: "70+", label: "Industry Speakers & Mentors" },
  { value: "₹30,000+", label: "Prize Pool & Awards" }
];

export const sponsors: Sponsor[] = [
  { name: "Intellexa REC", category: "powered-by", logoPlaceholder: "IREC" },
  { name: "Rajalakshmi Engineering College", category: "title", logoPlaceholder: "REC" },
  { name: "HappyFox", category: "co-powered", logoPlaceholder: "HF" },
  { name: "ElevenLabs", category: "normal", logoPlaceholder: "11L" },
  { name: "Notion", category: "normal", logoPlaceholder: "N" },
  { name: ".xyz", category: "normal", logoPlaceholder: "XYZ" },
  { name: "Balsamiq", category: "normal", logoPlaceholder: "B" },
  { name: "Mastra", category: "normal", logoPlaceholder: "M" },
  { name: "Mako IT Lab", category: "normal", logoPlaceholder: "Mak" },
  { name: "Interview Cake", category: "normal", logoPlaceholder: "IC" },
  { name: "Wyntrix", category: "normal", logoPlaceholder: "W" },
  { name: "Interview Buddy", category: "normal", logoPlaceholder: "IB" },
  { name: "Navan", category: "normal", logoPlaceholder: "Nav" },
  { name: "Yuniq", category: "normal", logoPlaceholder: "Y" }
];

export const communityPartners: Partner[] = [
  { name: "Data Circle", logoPlaceholder: "DC" },
  { name: "AI Geeks", logoPlaceholder: "AI" },
  { name: "Namma Flutter", logoPlaceholder: "NF" },
  { name: "W Tech Network", logoPlaceholder: "W" },
  { name: "Chennai ReactJS", logoPlaceholder: "CR" },
  { name: "Code-JVM", logoPlaceholder: "JVM" },
  { name: "CodeSapiens", logoPlaceholder: "CS" },
  { name: "Azure Developer Community", logoPlaceholder: "ADC" }
];

export const agenda: Milestone[] = [
  // Saturday
  { time: "9:00 – 9:30 AM", activity: "Registrations", day: "Saturday" },
  { time: "9:30 – 10:00 AM", activity: "Inauguration Ceremony", day: "Saturday" },
  { time: "10:00 – 10:30 AM", activity: "Problem Statements Announcement", day: "Saturday" },
  { time: "10:30 – 11:30 AM", activity: "Mentoring Session 1 (Ideation & Design Thinking)", day: "Saturday" },
  { time: "12:00 – 1:00 PM", activity: "Evaluation Round 1 (Idea Validation & Feasibility)", day: "Saturday" },
  { time: "1:00 – 2:00 PM", activity: "Lunch Break & Networking", day: "Saturday" },
  { time: "4:30 – 5:30 PM", activity: "Mentoring Session 2 (Technical & Architecture Guidance)", day: "Saturday" },
  { time: "7:00 – 8:00 PM", activity: "Evaluation Round 2 (Code Review & Implementation)", day: "Saturday" },
  { time: "8:00 – 9:00 PM", activity: "Dinner & Energy Refresh", day: "Saturday" },
  // Sunday
  { time: "8:00 – 9:00 AM", activity: "Breakfast & Morning Coding Support", day: "Sunday" },
  { time: "10:00 AM", activity: "Hacking Ends (Final Code Lock)", day: "Sunday" },
  { time: "10:00 – 11:00 AM", activity: "Final Evaluation (Drafting Project Demos)", day: "Sunday" },
  { time: "11:00 – 12:00 PM", activity: "Mentorship: Taking Products to Real-World & Incubators", day: "Sunday" },
  { time: "12:00 – 1:00 PM", activity: "Lunch Break", day: "Sunday" },
  { time: "1:00 – 2:00 PM", activity: "Final Presentations (Top 6 Highlight Teams)", day: "Sunday" },
  { time: "2:00 – 2:30 PM", activity: "Prize Distribution & Closing Ceremony", day: "Sunday" }
];

export const importantDates = [
  { event: "Registrations Open", date: "June 1, 2026", note: "On Unstop platform" },
  { event: "Registrations Close", date: "June 30, 2026", note: "Hurry up to secure a spot!" },
  { event: "Top 50 Teams Announcement", date: "July 15, 2026", note: "Based on online idea evaluation" },
  { event: "Offline Grand Finale", date: "August 1–2, 2026", note: "Rajalakshmi Engineering College Chennai" }
];

export const pathways = [
  { 
    title: "Converting Ideas into Patents", 
    desc: "Get expert assistance from IP coordinators to convert your innovation into real patents.", 
    icon: ShieldAlert 
  },
  { 
    title: "Publishing Research Papers", 
    desc: "Collaborate with mentors to document and publish your findings in reputed peer-reviewed tech journals.", 
    icon: BookOpen 
  },
  { 
    title: "Building Startup Ventures", 
    desc: "Access incubator programs, seed funding networks, and pitch clinics specifically for female entrepreneurs.", 
    icon: Rocket 
  },
  { 
    title: "Exploring Incubation & Growth", 
    desc: "Leverage ecosystems and hardware/software partnerships to bring solutions closer to industrial production.", 
    icon: Sparkles 
  }
];

export const evaluationCriteria = [
  {
    title: "Problem Understanding",
    desc: "Depth of the solution's target addressable area, framing, and identification of user struggles.",
    icon: Search
  },
  {
    title: "Innovation & Originality",
    desc: "Differentiating factors, uniqueness of technology execution, or business logic model.",
    icon: Lightbulb
  },
  {
    title: "Feasibility & Potential",
    desc: "Technical implementation, complexity of the prototype, readiness of development.",
    icon: CheckCircle2
  },
  {
    title: "Social Impact & Scalability",
    desc: "How effectively can the solution scale to real communities, supporting the UN SDGs.",
    icon: Users
  }
];
