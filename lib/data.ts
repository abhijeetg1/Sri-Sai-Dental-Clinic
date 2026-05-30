import {
  Sparkles,
  Smile,
  AlignCenter,
  Heart,
  Zap,
  Baby,
  ShieldCheck,
  UserCheck,
  ThumbsUp,
  Cpu,
} from "lucide-react";

export const CLINIC_INFO = {
  name: "Sri Sai Dental Lab & Clinic",
  tagline: "Your Smile, Our Priority",
  address: "Dispensary Rd, Christanpara, Sonari, Jamshedpur, Jharkhand 831011",
  phone: "+91 98013 39938",
  email: "abhijeetgorai65@gmail.com",
  website: "www.srisaidentalclinic.com",
  hours: {
    weekdays: "Mon – Sat: 10:00 AM – 8:00 PM",
    sunday: "Sun: 10:00 AM – 2:00 PM",
  },
  social: {
    facebook: "#",
    instagram: "#",
    whatsapp: "https://wa.me/919801339938",
  },
  googleReviewsUrl: "https://maps.app.goo.gl/xNcQ22YPzifkYm6SA",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.0!2d86.1742471!3d22.819248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e478b985feff%3A0xf882d14595415dad!2sSri%20Sai%20Dental%20Lab%20%26%20Clinic!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
};

export const SERVICES = [
  {
    id: "teeth-cleaning",
    icon: Sparkles,
    title: "Teeth Cleaning",
    shortDesc:
      "Professional scaling and polishing to remove plaque, tartar, and surface stains for a fresh, healthy smile.",
    description:
      "Our professional teeth cleaning (scaling & polishing) removes built-up plaque and tartar that regular brushing can't reach. We use ultrasonic scalers and hand instruments to thoroughly clean all surfaces, followed by polishing for a smooth, stain-free finish.",
    bullets: [
      "Ultrasonic scaling & hand scaling",
      "Plaque and tartar removal",
      "Surface stain polishing",
      "Fluoride application",
      "Oral hygiene counseling",
    ],
    priceRange: "₹800 – ₹1,500",
    duration: "45–60 min",
  },
  {
    id: "whitening",
    icon: Smile,
    title: "Teeth Whitening",
    shortDesc:
      "Safe, effective in-clinic whitening treatments that brighten your smile by several shades in a single visit.",
    description:
      "Transform your smile with our professional whitening treatments. We use advanced bleaching agents that are far more effective than over-the-counter products, achieving dramatic results safely under clinical supervision.",
    bullets: [
      "In-office power whitening",
      "Take-home whitening kits",
      "Up to 8 shades brighter",
      "Sensitivity-free formula",
      "Long-lasting results",
    ],
    priceRange: "₹3,000 – ₹8,000",
    duration: "60–90 min",
  },
  {
    id: "braces",
    icon: AlignCenter,
    title: "Braces & Aligners",
    shortDesc:
      "Metal braces, ceramic braces, and clear aligner options to straighten teeth discreetly and effectively.",
    description:
      "We offer a full range of orthodontic solutions from traditional metal braces to modern clear aligners. Our experienced orthodontist creates a customized treatment plan to give you a perfectly aligned, confident smile.",
    bullets: [
      "Metal & ceramic braces",
      "Clear aligners (Invisalign-style)",
      "Retainers post-treatment",
      "Regular adjustment visits",
      "Digital smile preview",
    ],
    priceRange: "₹15,000 – ₹60,000",
    duration: "12–24 months",
  },
  {
    id: "root-canal",
    icon: Heart,
    title: "Root Canal Treatment",
    shortDesc:
      "Pain-free root canal therapy using modern rotary systems to save infected teeth and eliminate toothache.",
    description:
      "Modern root canal treatment is virtually painless thanks to advanced anesthesia and rotary instrumentation. We can save severely infected or damaged teeth that would otherwise need extraction, preserving your natural smile.",
    bullets: [
      "Advanced rotary endodontics",
      "Painless under local anesthesia",
      "Single or multi-visit options",
      "Crown restoration included",
      "High success rate",
    ],
    priceRange: "₹3,500 – ₹8,000",
    duration: "60–120 min",
  },
  {
    id: "implants",
    icon: Zap,
    title: "Dental Implants",
    shortDesc:
      "Permanent tooth replacement with titanium implants that look, feel, and function just like natural teeth.",
    description:
      "Dental implants are the gold standard for replacing missing teeth. A titanium post is surgically placed in the jawbone and topped with a natural-looking crown, giving you a permanent, maintenance-free replacement.",
    bullets: [
      "Titanium implant fixtures",
      "Zirconia/PFM crowns",
      "Bone grafting if needed",
      "Lifetime durability",
      "3D treatment planning",
    ],
    priceRange: "₹25,000 – ₹60,000",
    duration: "3–6 months total",
  },
  {
    id: "pediatric",
    icon: Baby,
    title: "Pediatric Dentistry",
    shortDesc:
      "Child-friendly dental care in a fun, calming environment — from first checkups to cavity prevention.",
    description:
      "We specialize in making dental visits a positive experience for children of all ages. From the first tooth checkup to orthodontic screening, we use gentle techniques and kid-friendly communication to build lifelong oral health habits.",
    bullets: [
      "First dental visit guidance",
      "Fluoride & sealant therapy",
      "Cavity treatment for kids",
      "Space maintainers",
      "Behavior management",
    ],
    priceRange: "₹500 – ₹3,000",
    duration: "30–45 min",
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: Cpu,
    title: "Advanced Equipment",
    description:
      "We use state-of-the-art digital X-rays, rotary endodontics, and laser dentistry for precise, comfortable treatments.",
  },
  {
    icon: UserCheck,
    title: "Experienced Dentists",
    description:
      "Our team of qualified and specialized dentists brings over a decade of combined expertise across all dental disciplines.",
  },
  {
    icon: ThumbsUp,
    title: "Painless Procedures",
    description:
      "We prioritize your comfort with advanced anesthesia, gentle techniques, and a calm, reassuring clinic environment.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Sterilization",
    description:
      "Every instrument is sterilized to international standards and we use disposable items wherever possible for your safety.",
  },
];

export const REVIEWS = [
  {
    id: 1,
    name: "TUSHAR",
    rating: 5,
    text: "Just had the best dental experience at Sri Sai Dental Lab & Clinic! Not only are their prices way more reasonable than other dentists in the area, but Dr. Rimjhim Pandey is fantastic. They explained everything thoroughly and answered all my questions patiently. The staff is friendly and professional too. So glad I found this place!",
    date: "a year ago",
    treatment: "General Dentistry",
  },
  {
    id: 2,
    name: "Aman Jaiswal",
    rating: 5,
    text: "My friend recommended me here. One of the best clinics with friendly dentist and advanced equipment. If anyone wants the best treatment at a reasonable price they can visit this clinic. Very happy with the treatment.",
    date: "a year ago",
    treatment: "Dental Treatment",
  },
  {
    id: 3,
    name: "Chandan Samal",
    rating: 5,
    text: "There was excellent doctors and my doubt is clear, efficient work ability. Dr. Rimjhim Pandey is most gentle and polite. Good dental doctor in Jamshedpur — she has well accuracy in all type of dental problem. Thank you for giving me a new smiling face!",
    date: "6 years ago",
    treatment: "Dental Care",
  },
  {
    id: 4,
    name: "Basant Karmakar",
    rating: 5,
    text: "Best dental and hygiene clinic. I must recommend.",
    date: "7 months ago",
    treatment: "Dental Hygiene",
  },
  {
    id: 5,
    name: "Sukhpreet Singh",
    rating: 5,
    text: "Good clinic, very hygienic and supportive staff.",
    date: "a year ago",
    treatment: "General Checkup",
  },
  {
    id: 6,
    name: "Bijoy Sahu",
    rating: 5,
    text: "Very nice. Great dental treatment done here. Highly satisfied with the results and the care provided by the team.",
    date: "2 years ago",
    treatment: "Dental Treatment",
  },
  {
    id: 7,
    name: "prosenjitish",
    rating: 5,
    text: "Very nice doctor, Dr. Rimjhim is very well skilled. Highly recommended dentist.",
    date: "4 years ago",
    treatment: "General Dentistry",
  },
];

export const DOCTORS = [
  {
    id: 1,
    name: "Dr. Rimjhim Pandey",
    qualification: "BDS, MDS",
    specialization: "Lead Dentist & Clinic Director",
    experience: "12+ Years",
    bio: "Dr. Rimjhim Pandey is the lead dentist and director of Sri Sai Dental Lab & Clinic. Known for her gentle approach, thoroughness, and excellent communication, she has helped thousands of patients across Jamshedpur achieve healthy, confident smiles.",
  },
  {
    id: 2,
    name: "Mr. Jitendra Gorai",
    qualification: "Dental Technician",
    specialization: "Senior Dental Lab Technician",
    experience: "40+ Years",
    bio: "Mr. Jitendra Gorai is a highly experienced senior dental lab technician with over 40 years of hands-on expertise. His precision craftsmanship in fabricating crowns, bridges, and prosthetics is a cornerstone of the clinic's exceptional quality.",
  },
  {
    id: 3,
    name: "Mr. Manmohan Sahu",
    qualification: "Dental Technician",
    specialization: "Senior Dental Lab Technician",
    experience: "40+ Years",
    bio: "Mr. Manmohan Sahu brings over 40 years of experience as a senior dental lab technician. His deep knowledge and meticulous attention to detail ensure every dental restoration meets the highest standards of fit, function, and aesthetics.",
  },
];

export const TIME_SLOTS = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
  "7:00 PM", "7:30 PM",
];
