export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  badge?: string;
}

export interface BlogArticle {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Complexe Immunité Pro",
    category: "Compléments alimentaires",
    price: "34,90 €",
    image: "https://images.unsplash.com/photo-1550572017-edd240b456dd?w=600&q=80",
    badge: "Best-seller",
  },
  {
    id: 2,
    name: "Oméga-3 Premium",
    category: "Compléments alimentaires",
    price: "28,50 €",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&q=80",
    badge: "Nouveau",
  },
  {
    id: 3,
    name: "Masque FFP2 Certifié",
    category: "Dispositifs de protection",
    price: "12,90 €",
    image: "https://images.unsplash.com/photo-1584013450082-ef9d8b97d762?w=600&q=80",
  },
  {
    id: 4,
    name: "Vitamine D3 + K2",
    category: "Compléments alimentaires",
    price: "19,90 €",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80",
    badge: "Pro santé",
  },
];

export const blogArticles: BlogArticle[] = [
  {
    id: 1,
    title: "Les bienfaits des oméga-3 sur la santé cardiovasculaire",
    excerpt:
      "Une revue scientifique approfondie des dernières études cliniques sur les acides gras essentiels.",
    category: "Nutrition",
    date: "15 juin 2026",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1532187863486-abf9db8811d6?w=600&q=80",
  },
  {
    id: 2,
    title: "Immunité et micronutriments : ce que dit la science",
    excerpt:
      "Analyse des mécanismes immunitaires et du rôle des vitamines dans la défense naturelle.",
    category: "Immunologie",
    date: "8 juin 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80",
  },
  {
    id: 3,
    title: "Dispositifs de protection : normes et certifications 2026",
    excerpt:
      "Guide complet sur les standards européens et les critères de sélection pour les professionnels.",
    category: "Protection",
    date: "1 juin 2026",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1584036561561-dadc5f449f62?w=600&q=80",
  },
];

export const stats: Stat[] = [
  { value: 2500, suffix: "+", label: "Produits migrés" },
  { value: 98, suffix: "%", label: "Score performance" },
  { value: 15000, suffix: "+", label: "Commandes traitées" },
  { value: 40, suffix: "%", label: "Gain de conversion" },
];

export const migrationSteps = [
  {
    step: "01",
    title: "Audit & Planification",
    description: "Analyse complète de l'infrastructure legacy et stratégie de migration.",
  },
  {
    step: "02",
    title: "Migration React + Supabase",
    description: "Refonte frontend moderne avec base de données cloud performante.",
  },
  {
    step: "03",
    title: "Redirections SEO 301",
    description: "Préservation du référencement et continuité du trafic organique.",
  },
  {
    step: "04",
    title: "Optimisation continue",
    description: "Surveillance des performances et amélioration de l'expérience utilisateur.",
  },
];

export const navLinks = [
  {
    label: "Produits",
    href: "#produits",
    children: ["Compléments alimentaires", "Dispositifs de protection", "Nouveautés", "Promotions"],
  },
  {
    label: "Blog scientifique",
    href: "#blog",
    children: ["Nutrition", "Immunologie", "Protection", "Recherches"],
  },
  {
    label: "Espace Pro",
    href: "#espace-pro",
    children: ["Connexion pro", "Catalogue B2B", "Formation", "Support"],
  },
];
