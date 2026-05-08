import { useState, useEffect, useRef, useCallback } from "react";

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { overflow-x: hidden; }

  :root {
    --bg: #07060e;
    --bg2: #0d0b1a;
    --surface: rgba(255,255,255,0.03);
    --surface2: rgba(255,255,255,0.06);
    --border: rgba(255,255,255,0.07);
    --border2: rgba(255,255,255,0.12);
    --text: #f5f0ff;
    --muted: rgba(245,240,255,0.4);
    --gold: #c9a84c;
    --gold2: #e8c97a;
    --gold-glow: rgba(201,168,76,0.25);
    --purple: #8b5cf6;
    --purple2: #a78bfa;
    --rose: #f43f5e;
    --teal: #14b8a6;
    --emerald: #10b981;
    --accent: #c9a84c;
    --glow: rgba(139,92,246,0.2);
    --nav-h: 72px;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: linear-gradient(var(--gold), var(--purple)); border-radius: 99px; }

  input, select, textarea { font-family: inherit; }
  input::placeholder { color: var(--muted); }
  select option { background: #0d0b1a; color: var(--text); }
  button { font-family: inherit; cursor: pointer; }

  @keyframes float1 {
    0%,100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-28px) rotate(4deg); }
  }
  @keyframes float2 {
    0%,100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(22px) rotate(-3deg); }
  }
  @keyframes drift {
    0%,100% { transform: translateX(0); }
    50% { transform: translateX(18px); }
  }
  @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes spin-rev { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
  @keyframes shimmer {
    0% { background-position: -300% center; }
    100% { background-position: 300% center; }
  }
  @keyframes gold-shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; } to { opacity: 1; }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes slideRight {
    from { transform: translateX(110%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideLeft {
    from { transform: translateX(-40px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-16px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
  @keyframes pulse-dot {
    0%,100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.5); opacity: 0.5; }
  }
  @keyframes glow-breathe {
    0%,100% { box-shadow: 0 0 20px var(--gold-glow), 0 0 40px rgba(139,92,246,0.1); }
    50% { box-shadow: 0 0 40px var(--gold-glow), 0 0 80px rgba(139,92,246,0.2); }
  }
  @keyframes border-rotate {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes checkmark {
    from { stroke-dashoffset: 100; }
    to { stroke-dashoffset: 0; }
  }
  @keyframes confetti {
    0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
    100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }
  @keyframes particle-rise {
    0% { transform: translateY(100px) scale(0); opacity: 0; }
    50% { opacity: 0.8; }
    100% { transform: translateY(-100px) scale(1); opacity: 0; }
  }
  @keyframes nav-reveal {
    from { transform: translateY(-100%); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  @keyframes number-up {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes expandDown {
    from { opacity: 0; max-height: 0; transform: translateY(-8px); }
    to { opacity: 1; max-height: 500px; transform: translateY(0); }
  }
  @keyframes lineGrow {
    from { width: 0; }
    to { width: 100%; }
  }
  @keyframes ripple {
    0% { transform: scale(0.8); opacity: 1; }
    100% { transform: scale(2.4); opacity: 0; }
  }
  @keyframes orb-drift {
    0%,100% { transform: translate(0,0) scale(1); }
    33% { transform: translate(30px,-20px) scale(1.05); }
    66% { transform: translate(-20px,15px) scale(0.95); }
  }

  .luxury-card {
    transition: transform 0.4s cubic-bezier(0.34,1.2,0.64,1), box-shadow 0.4s ease, border-color 0.3s ease;
  }
  .luxury-card:hover {
    transform: translateY(-10px) scale(1.01);
    box-shadow: 0 40px 80px rgba(0,0,0,0.7), 0 0 40px var(--gold-glow);
  }
  .btn-luxury {
    position: relative; overflow: hidden;
    transition: all 0.35s ease;
  }
  .btn-luxury::before {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent 50%);
    transform: translateX(-100%) skewX(-15deg);
    transition: transform 0.5s ease;
  }
  .btn-luxury:hover::before { transform: translateX(150%) skewX(-15deg); }
  .btn-luxury:hover { transform: translateY(-2px); box-shadow: 0 12px 40px var(--gold-glow); }

  .gold-text {
    background: linear-gradient(135deg, var(--gold), var(--gold2), #f5e4a0, var(--gold));
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: gold-shimmer 4s linear infinite;
  }
  .shimmer-text {
    background: linear-gradient(90deg, var(--purple2), var(--gold2), var(--teal), var(--purple2));
    background-size: 300% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmer 4s linear infinite;
  }
  .glass-luxe {
    background: rgba(255,255,255,0.04);
    backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,0.08);
  }
  .grid-bg {
    background-image:
      linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .tag-luxe {
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.25);
    color: var(--gold2);
    border-radius: 4px;
    padding: 2px 10px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  @keyframes twinkle {
    0%,100% { opacity: 0.2; transform: scale(0.8); }
    50% { opacity: 1; transform: scale(1.2); }
  }
  @keyframes heartbeat {
    0%,100% { transform: scale(1); }
    15% { transform: scale(1.25); }
    30% { transform: scale(1); }
    45% { transform: scale(1.15); }
    60% { transform: scale(1); }
  }
  @keyframes sparkle-pop {
    0% { transform: scale(0) rotate(0deg); opacity: 1; }
    100% { transform: scale(1.5) rotate(180deg); opacity: 0; }
  }
  @keyframes bounce-in {
    0% { transform: scale(0.3); opacity: 0; }
    50% { transform: scale(1.1); }
    70% { transform: scale(0.95); }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes wave {
    0%,100% { transform: rotate(0deg); }
    25% { transform: rotate(20deg); }
    75% { transform: rotate(-15deg); }
  }
  @keyframes slide-up-fade {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes glow-pulse {
    0%,100% { filter: brightness(1); }
    50% { filter: brightness(1.3) drop-shadow(0 0 8px var(--gold)); }
  }
  @keyframes rotate-gradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .footer-link-btn:hover {
    color: var(--gold2) !important;
    transform: translateX(4px) !important;
  }

  .cute-hover {
    transition: all 0.3s cubic-bezier(0.34,1.4,0.64,1) !important;
  }
  .cute-hover:hover {
    transform: scale(1.05) translateY(-2px) !important;
  }

  .star-twinkle {
    animation: twinkle var(--dur, 2s) ease-in-out infinite;
    animation-delay: var(--delay, 0s);
  }

  /* Shimmer on card images */
  .course-img-wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%);
    transform: translateX(-100%);
    transition: transform 0.6s ease;
  }
  .course-img-wrap:hover::after {
    transform: translateX(100%);
  }
  .mega-menu {
    position: absolute;
    top: calc(100% + 12px);
    left: 50%;
    transform: translateX(-50%);
    width: 680px;
    background: rgba(13,11,26,0.97);
    backdrop-filter: blur(40px);
    border: 1px solid rgba(201,168,76,0.2);
    border-radius: 20px;
    padding: 28px;
    box-shadow: 0 40px 80px rgba(0,0,0,0.8), 0 0 40px rgba(201,168,76,0.06);
    opacity: 0;
    pointer-events: none;
    transform: translateX(-50%) translateY(-10px);
    transition: all 0.35s cubic-bezier(0.34,1.2,0.64,1);
    z-index: 1000;
  }
  .mega-menu.open {
    opacity: 1;
    pointer-events: all;
    transform: translateX(-50%) translateY(0);
  }

  /* CURRICULUM HOVER */
  .curriculum-row {
    transition: all 0.3s ease;
  }
  .curriculum-row:hover {
    background: rgba(201,168,76,0.05) !important;
    border-color: rgba(201,168,76,0.25) !important;
  }
  .curriculum-expand {
    overflow: hidden;
    transition: max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease, padding 0.3s ease;
    max-height: 0;
    opacity: 0;
  }
  .curriculum-expand.open {
    max-height: 600px;
    opacity: 1;
  }

  /* ABOUT PAGE */
  .about-value-card {
    transition: all 0.4s cubic-bezier(0.34,1.2,0.64,1);
  }
  .about-value-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 30px 60px rgba(0,0,0,0.5);
  }
  .team-card {
    transition: all 0.35s ease;
    cursor: default;
  }
  .team-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
  }
  .team-card:hover .team-avatar {
    box-shadow: 0 0 40px var(--gold-glow);
    transform: scale(1.05);
  }
  .team-avatar {
    transition: all 0.35s ease;
  }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .hide-tablet { display: none !important; }
    .courses-grid-3 { grid-template-columns: repeat(2, 1fr) !important; }
    .detail-grid { grid-template-columns: 1fr !important; }
    .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .sidebar-filter { display: none !important; }
    .full-width-mobile { width: 100% !important; }
    .about-grid { grid-template-columns: 1fr !important; }
    .team-grid { grid-template-columns: repeat(2, 1fr) !important; }
  }
  @media (max-width: 768px) {
    .hero-headline { font-size: clamp(2.2rem, 8vw, 3.5rem) !important; }
    .courses-grid-3 { grid-template-columns: 1fr !important; }
    .hide-mobile { display: none !important; }
    .nav-search { display: none !important; }
    .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .testimonials-grid { grid-template-columns: 1fr !important; }
    .dashboard-stats { grid-template-columns: repeat(2, 1fr) !important; }
    .category-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .courses-section-grid { grid-template-columns: repeat(1, 1fr) !important; }
    .mega-menu { width: 95vw; }
    .cart-drawer { width: 100vw !important; }
    .team-grid { grid-template-columns: 1fr !important; }
    .values-grid { grid-template-columns: repeat(2, 1fr) !important; }
  }
  @media (max-width: 480px) {
    .hero-ctas { flex-direction: column !important; }
    .stats-grid { grid-template-columns: 1fr 1fr !important; }
    .courses-grid-3 { grid-template-columns: 1fr !important; }
    .filter-bar { flex-direction: column !important; gap: 10px !important; }
    .values-grid { grid-template-columns: 1fr !important; }
  }
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Web Dev", "Design", "Data Science", "Mobile", "DevOps", "AI/ML", "Cybersecurity", "Cloud", "Blockchain", "Game Dev", "3D/Animation"];

const INSTRUCTORS = [
  "Arjun Mehta", "Priya Sharma", "Rahul Verma", "Sneha Patel", "Vikram Singh",
  "Meera Krishnan", "Aditya Rao", "Kavya Nair", "Rohit Gupta", "Ananya Iyer",
  "Deepak Chandra", "Siddharth Joshi", "Pooja Reddy", "Manish Kumar", "Lakshmi Pillai"
];

const COURSE_IMAGES = [
  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
  "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&q=80",
  "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600&q=80",
  "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80",
  "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=600&q=80",
  "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&q=80",
];

const ACCENTS = ["#c9a84c", "#8b5cf6", "#14b8a6", "#f43f5e", "#10b981", "#f59e0b", "#3b82f6", "#ec4899"];

const RAW_COURSES = [
  { id: 1, title: "Full-Stack React & Node.js", category: "Web Dev", price: 1299, originalPrice: 3499, rating: 4.8, reviews: 2341, students: 18400, duration: "42h", lessons: 187, level: "Intermediate", tags: ["React", "Node", "MongoDB"], description: "Build production-ready full-stack apps from scratch. Covers REST APIs, auth, and deployment to AWS." },
  { id: 2, title: "UI/UX Design Masterclass", category: "Design", price: 999, originalPrice: 2999, rating: 4.9, reviews: 1876, students: 12300, duration: "28h", lessons: 124, level: "Beginner", tags: ["Figma", "Prototyping", "Research"], description: "Master the complete design process from user research to high-fidelity interactive prototypes." },
  { id: 3, title: "Python for Data Science", category: "Data Science", price: 1499, originalPrice: 3999, rating: 4.7, reviews: 3102, students: 24700, duration: "56h", lessons: 210, level: "Beginner", tags: ["Python", "Pandas", "ML"], description: "From Python basics to machine learning models. The most complete data science course in India." },
  { id: 4, title: "React Native Mobile Dev", category: "Mobile", price: 1199, originalPrice: 3299, rating: 4.6, reviews: 987, students: 7800, duration: "34h", lessons: 145, level: "Intermediate", tags: ["React Native", "Expo", "iOS", "Android"], description: "Build cross-platform iOS & Android apps with React Native and Expo." },
  { id: 5, title: "DevOps & CI/CD with Docker", category: "DevOps", price: 1399, originalPrice: 3799, rating: 4.8, reviews: 1543, students: 9200, duration: "38h", lessons: 162, level: "Advanced", tags: ["Docker", "Kubernetes", "GitHub Actions"], description: "Master containerization, orchestration, and modern DevOps workflows." },
  { id: 6, title: "Advanced CSS & Animations", category: "Web Dev", price: 799, originalPrice: 1999, rating: 4.9, reviews: 2210, students: 15600, duration: "22h", lessons: 98, level: "Intermediate", tags: ["CSS", "GSAP", "Tailwind"], description: "Master modern CSS, animations, and build stunning web experiences that wow." },
  { id: 7, title: "Machine Learning with TensorFlow", category: "AI/ML", price: 1699, originalPrice: 4499, rating: 4.8, reviews: 2890, students: 21000, duration: "65h", lessons: 240, level: "Advanced", tags: ["TensorFlow", "Neural Networks", "Deep Learning"], description: "Build, train, and deploy neural networks. From perceptrons to transformers." },
  { id: 8, title: "Ethical Hacking & Cybersecurity", category: "Cybersecurity", price: 1599, originalPrice: 4299, rating: 4.7, reviews: 1654, students: 13400, duration: "48h", lessons: 198, level: "Intermediate", tags: ["Penetration Testing", "OWASP", "Kali Linux"], description: "Learn ethical hacking, pen testing, and secure your applications like a pro." },
  { id: 9, title: "AWS Solutions Architect", category: "Cloud", price: 1899, originalPrice: 4999, rating: 4.9, reviews: 3421, students: 28900, duration: "52h", lessons: 220, level: "Advanced", tags: ["AWS", "EC2", "S3", "Lambda"], description: "Prepare for the AWS Solutions Architect exam and build scalable cloud infrastructure." },
  { id: 10, title: "Flutter App Development", category: "Mobile", price: 1099, originalPrice: 2899, rating: 4.7, reviews: 876, students: 6700, duration: "36h", lessons: 152, level: "Beginner", tags: ["Flutter", "Dart", "Firebase"], description: "Build beautiful cross-platform apps for iOS, Android and web with Flutter." },
  { id: 11, title: "Web3 & Solidity Blockchain", category: "Blockchain", price: 1799, originalPrice: 4799, rating: 4.6, reviews: 654, students: 4300, duration: "44h", lessons: 178, level: "Advanced", tags: ["Solidity", "Ethereum", "Smart Contracts"], description: "Build decentralized applications, write smart contracts, and deploy to the Ethereum network." },
  { id: 12, title: "Unity Game Development", category: "Game Dev", price: 1299, originalPrice: 3499, rating: 4.8, reviews: 1432, students: 11200, duration: "58h", lessons: 232, level: "Beginner", tags: ["Unity", "C#", "3D", "2D"], description: "Create stunning 2D and 3D games from scratch. Design, code, deploy to mobile and PC." },
  { id: 13, title: "Blender 3D Modeling & Animation", category: "3D/Animation", price: 1199, originalPrice: 3199, rating: 4.8, reviews: 1876, students: 14500, duration: "46h", lessons: 186, level: "Beginner", tags: ["Blender", "3D Modeling", "VFX"], description: "Master 3D modeling, rigging, and rendering in Blender — from zero to cinematic." },
  { id: 14, title: "Natural Language Processing", category: "AI/ML", price: 1599, originalPrice: 4299, rating: 4.7, reviews: 1234, students: 9800, duration: "42h", lessons: 170, level: "Advanced", tags: ["NLP", "BERT", "LLMs"], description: "Build chatbots, text classifiers, and sentiment analyzers using state-of-the-art NLP." },
  { id: 15, title: "Vue.js 3 Complete Guide", category: "Web Dev", price: 899, originalPrice: 2499, rating: 4.7, reviews: 987, students: 8600, duration: "30h", lessons: 125, level: "Intermediate", tags: ["Vue", "Composition API", "Pinia"], description: "Master Vue 3 with the Composition API, Pinia, and server-side rendering with Nuxt." },
  { id: 16, title: "Azure Cloud Fundamentals", category: "Cloud", price: 1299, originalPrice: 3499, rating: 4.6, reviews: 876, students: 7200, duration: "32h", lessons: 138, level: "Beginner", tags: ["Azure", "Microsoft", "Cloud"], description: "Get Microsoft Azure certified and start your cloud career with hands-on labs." },
  { id: 17, title: "Motion Design in After Effects", category: "3D/Animation", price: 1099, originalPrice: 2999, rating: 4.8, reviews: 1543, students: 12100, duration: "38h", lessons: 156, level: "Intermediate", tags: ["After Effects", "Motion Graphics", "Cinema 4D"], description: "Create breathtaking motion graphics, title sequences, and visual effects for video." },
  { id: 18, title: "iOS Development with Swift", category: "Mobile", price: 1399, originalPrice: 3799, rating: 4.7, reviews: 1098, students: 8900, duration: "40h", lessons: 168, level: "Intermediate", tags: ["Swift", "SwiftUI", "Xcode"], description: "Build native iOS apps with Swift and SwiftUI. Publish to the App Store." },
  { id: 19, title: "Kubernetes for DevOps", category: "DevOps", price: 1599, originalPrice: 4299, rating: 4.8, reviews: 1234, students: 10400, duration: "44h", lessons: 180, level: "Advanced", tags: ["Kubernetes", "Helm", "Istio"], description: "Master Kubernetes orchestration, service meshes, and production deployments." },
  { id: 20, title: "Figma for Developers", category: "Design", price: 699, originalPrice: 1799, rating: 4.9, reviews: 2345, students: 19800, duration: "18h", lessons: 78, level: "Beginner", tags: ["Figma", "Design Systems", "Tokens"], description: "Learn Figma from a developer's perspective. Build design systems and component libraries." },
  { id: 21, title: "Computer Vision with OpenCV", category: "AI/ML", price: 1499, originalPrice: 3999, rating: 4.7, reviews: 876, students: 7100, duration: "38h", lessons: 155, level: "Advanced", tags: ["OpenCV", "PyTorch", "YOLO"], description: "Object detection, image segmentation, and real-time video processing with Python." },
  { id: 22, title: "Prompt Engineering for AI", category: "AI/ML", price: 799, originalPrice: 1999, rating: 4.9, reviews: 3456, students: 31200, duration: "14h", lessons: 58, level: "Beginner", tags: ["ChatGPT", "Claude", "LLMs", "RAG"], description: "Master the art of prompt engineering. Build AI-powered apps with GPT-4, Claude, and open-source models." },
  { id: 23, title: "Next.js 14 Full Stack", category: "Web Dev", price: 1299, originalPrice: 3499, rating: 4.9, reviews: 2876, students: 22300, duration: "40h", lessons: 165, level: "Intermediate", tags: ["Next.js", "App Router", "Server Actions"], description: "Build full-stack apps with Next.js 14 App Router, Server Actions, and Vercel AI SDK." },
  { id: 24, title: "LangChain & RAG Applications", category: "AI/ML", price: 1499, originalPrice: 3999, rating: 4.9, reviews: 1876, students: 15300, duration: "32h", lessons: 132, level: "Advanced", tags: ["LangChain", "RAG", "Vector DB"], description: "Build production LLM applications with LangChain, RAG pipelines, and vector databases." },
  { id: 25, title: "Unreal Engine 5 Game Dev", category: "Game Dev", price: 1499, originalPrice: 3999, rating: 4.9, reviews: 2109, students: 16700, duration: "62h", lessons: 248, level: "Intermediate", tags: ["Unreal Engine", "Blueprints", "Nanite"], description: "Create AAA-quality games with Unreal Engine 5's Lumen and Nanite technology." },
  { id: 26, title: "Deep Learning with PyTorch", category: "AI/ML", price: 1699, originalPrice: 4499, rating: 4.8, reviews: 1876, students: 14900, duration: "50h", lessons: 205, level: "Advanced", tags: ["PyTorch", "CNN", "Transformers"], description: "Build and train deep learning models with PyTorch. From CNNs to Vision Transformers." },
  { id: 27, title: "Django REST API Development", category: "Web Dev", price: 1099, originalPrice: 2999, rating: 4.7, reviews: 1456, students: 11200, duration: "32h", lessons: 135, level: "Intermediate", tags: ["Django", "DRF", "PostgreSQL"], description: "Build production-ready REST APIs with Django, PostgreSQL, Redis, and Celery." },
  { id: 28, title: "Tailwind CSS Mastery", category: "Web Dev", price: 699, originalPrice: 1799, rating: 4.9, reviews: 2876, students: 24100, duration: "16h", lessons: 68, level: "Beginner", tags: ["Tailwind", "Utility CSS", "Components"], description: "Build beautiful UIs faster than ever with Tailwind CSS 3. From basics to advanced patterns." },
  { id: 29, title: "AWS Machine Learning Specialty", category: "AI/ML", price: 1999, originalPrice: 5499, rating: 4.8, reviews: 987, students: 7800, duration: "55h", lessons: 225, level: "Advanced", tags: ["AWS SageMaker", "MLOps", "Rekognition"], description: "Prepare for AWS ML Specialty certification. Build and deploy ML models on AWS." },
  { id: 30, title: "Android Development with Kotlin", category: "Mobile", price: 1199, originalPrice: 3199, rating: 4.7, reviews: 1234, students: 10100, duration: "42h", lessons: 172, level: "Intermediate", tags: ["Kotlin", "Jetpack Compose", "Android"], description: "Build modern Android apps with Kotlin, Jetpack Compose, and Android Architecture Components." },
  { id: 31, title: "TypeScript Advanced Patterns", category: "Web Dev", price: 999, originalPrice: 2699, rating: 4.8, reviews: 1654, students: 13200, duration: "26h", lessons: 110, level: "Advanced", tags: ["TypeScript", "Generics", "Decorators"], description: "Master TypeScript's type system, generics, decorators, and advanced patterns for large-scale apps." },
  { id: 32, title: "GraphQL API Design", category: "Web Dev", price: 1099, originalPrice: 2999, rating: 4.7, reviews: 987, students: 8400, duration: "28h", lessons: 118, level: "Intermediate", tags: ["GraphQL", "Apollo", "Node"], description: "Design and build production GraphQL APIs with Apollo Server, subscriptions, and federated schemas." },
  { id: 33, title: "Rust Systems Programming", category: "Web Dev", price: 1399, originalPrice: 3799, rating: 4.8, reviews: 1234, students: 9800, duration: "50h", lessons: 200, level: "Advanced", tags: ["Rust", "WebAssembly", "Systems"], description: "Learn Rust from zero to production. Memory safety, concurrency, and WebAssembly compilation." },
  { id: 34, title: "Go Programming Mastery", category: "Web Dev", price: 1199, originalPrice: 3299, rating: 4.8, reviews: 1876, students: 14900, duration: "36h", lessons: 148, level: "Intermediate", tags: ["Go", "Microservices", "gRPC"], description: "Build fast, concurrent backends with Go. REST APIs, gRPC, and microservices architecture." },
  { id: 35, title: "Data Engineering with Spark", category: "Data Science", price: 1799, originalPrice: 4799, rating: 4.8, reviews: 1123, students: 8900, duration: "55h", lessons: 220, level: "Advanced", tags: ["Apache Spark", "PySpark", "Hadoop"], description: "Process petabytes of data with Apache Spark, build data pipelines, and architect data lakes." },
  { id: 36, title: "SQL & Database Mastery", category: "Data Science", price: 899, originalPrice: 2499, rating: 4.9, reviews: 3421, students: 28700, duration: "32h", lessons: 130, level: "Beginner", tags: ["SQL", "PostgreSQL", "MySQL"], description: "From SQL basics to advanced query optimization, window functions, and database design patterns." },
  { id: 37, title: "Power BI & Data Analytics", category: "Data Science", price: 1099, originalPrice: 2999, rating: 4.7, reviews: 1876, students: 15300, duration: "30h", lessons: 125, level: "Beginner", tags: ["Power BI", "DAX", "Business Intelligence"], description: "Build stunning dashboards and reports with Power BI. Transform raw data into business insights." },
  { id: 38, title: "Reinforcement Learning", category: "AI/ML", price: 1799, originalPrice: 4799, rating: 4.8, reviews: 876, students: 6800, duration: "48h", lessons: 195, level: "Advanced", tags: ["RL", "OpenAI Gym", "PPO"], description: "Train agents to master games and real-world tasks with deep reinforcement learning algorithms." },
  { id: 39, title: "MLOps & Model Deployment", category: "AI/ML", price: 1599, originalPrice: 4299, rating: 4.8, reviews: 1234, students: 9800, duration: "40h", lessons: 162, level: "Advanced", tags: ["MLflow", "Kubernetes", "Model Serving"], description: "Deploy, monitor, and maintain ML models in production with modern MLOps practices." },
  { id: 40, title: "Generative AI with Diffusion Models", category: "AI/ML", price: 1699, originalPrice: 4499, rating: 4.9, reviews: 2341, students: 18700, duration: "38h", lessons: 155, level: "Advanced", tags: ["Stable Diffusion", "GANs", "VAE"], description: "Build image, video, and audio generation models. From GANs to latent diffusion transformers." },
  { id: 41, title: "Cybersecurity SOC Analyst", category: "Cybersecurity", price: 1499, originalPrice: 3999, rating: 4.7, reviews: 987, students: 7800, duration: "44h", lessons: 178, level: "Intermediate", tags: ["SIEM", "Threat Hunting", "Incident Response"], description: "Become a Security Operations Center analyst. Detect threats, respond to incidents, and hunt attackers." },
  { id: 42, title: "Bug Bounty Hunting", category: "Cybersecurity", price: 1299, originalPrice: 3499, rating: 4.8, reviews: 1456, students: 11200, duration: "38h", lessons: 158, level: "Intermediate", tags: ["Bug Bounty", "Web Hacking", "OWASP"], description: "Find and report vulnerabilities in real applications. Build a career in ethical bug bounty hunting." },
  { id: 43, title: "Network Security & Firewalls", category: "Cybersecurity", price: 1399, originalPrice: 3799, rating: 4.7, reviews: 876, students: 7100, duration: "36h", lessons: 145, level: "Advanced", tags: ["Firewalls", "VPN", "IDS/IPS"], description: "Design and defend enterprise networks. Firewalls, VPNs, intrusion detection, and Zero Trust." },
  { id: 44, title: "GCP Professional Cloud Architect", category: "Cloud", price: 1999, originalPrice: 5299, rating: 4.9, reviews: 2109, students: 16700, duration: "58h", lessons: 235, level: "Advanced", tags: ["GCP", "BigQuery", "Kubernetes Engine"], description: "Architect scalable systems on Google Cloud Platform. Ace the Professional Cloud Architect exam." },
  { id: 45, title: "Terraform & Infrastructure as Code", category: "DevOps", price: 1299, originalPrice: 3499, rating: 4.8, reviews: 1456, students: 11200, duration: "32h", lessons: 132, level: "Intermediate", tags: ["Terraform", "IaC", "AWS"], description: "Provision and manage cloud infrastructure with Terraform. GitOps workflows and multi-cloud strategies." },
  { id: 46, title: "Jenkins & CI/CD Pipelines", category: "DevOps", price: 1099, originalPrice: 2999, rating: 4.7, reviews: 1098, students: 8700, duration: "28h", lessons: 118, level: "Intermediate", tags: ["Jenkins", "CI/CD", "Pipeline as Code"], description: "Build automated CI/CD pipelines with Jenkins, GitHub Actions, and ArgoCD for zero-downtime deployments." },
  { id: 47, title: "Figma Advanced & Design Systems", category: "Design", price: 1099, originalPrice: 2999, rating: 4.9, reviews: 2876, students: 23100, duration: "32h", lessons: 132, level: "Intermediate", tags: ["Figma", "Design Systems", "Variables"], description: "Build enterprise-grade design systems in Figma with components, variables, and auto-layout mastery." },
  { id: 48, title: "Brand Identity Design", category: "Design", price: 999, originalPrice: 2699, rating: 4.8, reviews: 1654, students: 13300, duration: "28h", lessons: 115, level: "Intermediate", tags: ["Branding", "Illustrator", "Identity"], description: "Create unforgettable brand identities from strategy to visual language. Logo, typography, color systems." },
  { id: 49, title: "Motion Graphics & VFX", category: "3D/Animation", price: 1299, originalPrice: 3499, rating: 4.8, reviews: 1432, students: 11500, duration: "44h", lessons: 178, level: "Intermediate", tags: ["After Effects", "Cinema 4D", "VFX"], description: "Create Hollywood-grade visual effects and motion graphics for film, TV, and social media." },
  { id: 50, title: "3D Product Visualization", category: "3D/Animation", price: 1199, originalPrice: 3299, rating: 4.9, reviews: 1876, students: 15200, duration: "38h", lessons: 155, level: "Intermediate", tags: ["Blender", "KeyShot", "Product Design"], description: "Create photorealistic 3D product renders for e-commerce, advertising, and industrial design." },
  { id: 51, title: "Pixel Art & Game Assets", category: "Game Dev", price: 799, originalPrice: 1999, rating: 4.8, reviews: 1234, students: 9900, duration: "24h", lessons: 98, level: "Beginner", tags: ["Pixel Art", "Aseprite", "Game Assets"], description: "Create stunning pixel art sprites, tilesets, and animations for indie games." },
  { id: 52, title: "Game Design & Level Design", category: "Game Dev", price: 1099, originalPrice: 2999, rating: 4.7, reviews: 987, students: 7900, duration: "30h", lessons: 122, level: "Intermediate", tags: ["Game Design", "Level Design", "Prototyping"], description: "Master the principles of game design, player psychology, and creating compelling game loops." },
  { id: 53, title: "Web3 DeFi Development", category: "Blockchain", price: 1899, originalPrice: 4999, rating: 4.7, reviews: 765, students: 6100, duration: "48h", lessons: 195, level: "Advanced", tags: ["DeFi", "Solidity", "Uniswap"], description: "Build decentralized finance protocols — AMMs, lending pools, yield farms, and governance DAOs." },
  { id: 54, title: "NFT & Marketplace Development", category: "Blockchain", price: 1699, originalPrice: 4499, rating: 4.6, reviews: 654, students: 5200, duration: "36h", lessons: 148, level: "Advanced", tags: ["NFT", "ERC-721", "Marketplace"], description: "Create NFT collections, build OpenSea-style marketplaces, and implement royalty mechanisms." },
  { id: 55, title: "React Performance Optimization", category: "Web Dev", price: 999, originalPrice: 2699, rating: 4.9, reviews: 2109, students: 17200, duration: "22h", lessons: 90, level: "Advanced", tags: ["React", "Profiler", "Memoization"], description: "Master React performance: code splitting, virtualization, Suspense, and React 19's new compiler." },
  { id: 56, title: "Svelte & SvelteKit", category: "Web Dev", price: 899, originalPrice: 2399, rating: 4.8, reviews: 1234, students: 9800, duration: "26h", lessons: 108, level: "Intermediate", tags: ["Svelte", "SvelteKit", "SSR"], description: "Build blazing-fast web apps with Svelte's revolutionary compiler-based approach." },
  { id: 57, title: "Python Automation & Scripting", category: "Data Science", price: 799, originalPrice: 1999, rating: 4.9, reviews: 4321, students: 35100, duration: "20h", lessons: 82, level: "Beginner", tags: ["Python", "Automation", "Selenium"], description: "Automate everything with Python: web scraping, file processing, APIs, and browser automation." },
  { id: 58, title: "R for Data Science", category: "Data Science", price: 999, originalPrice: 2699, rating: 4.7, reviews: 876, students: 7000, duration: "34h", lessons: 138, level: "Intermediate", tags: ["R", "ggplot2", "Tidyverse"], description: "Statistical computing with R: data wrangling, visualization, and machine learning models." },
  { id: 59, title: "Time Series & Forecasting", category: "Data Science", price: 1299, originalPrice: 3499, rating: 4.8, reviews: 987, students: 7900, duration: "36h", lessons: 148, level: "Advanced", tags: ["ARIMA", "Prophet", "LSTM"], description: "Predict the future with time series analysis: ARIMA, Prophet, and deep learning forecasting models." },
  { id: 60, title: "Apache Kafka & Event Streaming", category: "DevOps", price: 1599, originalPrice: 4299, rating: 4.8, reviews: 1098, students: 8700, duration: "38h", lessons: 155, level: "Advanced", tags: ["Kafka", "Event Streaming", "Microservices"], description: "Build event-driven architectures with Kafka: producers, consumers, streams, and real-time pipelines." },
  { id: 61, title: "Redis & Caching Strategies", category: "Web Dev", price: 899, originalPrice: 2399, rating: 4.8, reviews: 1456, students: 11600, duration: "20h", lessons: 82, level: "Intermediate", tags: ["Redis", "Caching", "Pub/Sub"], description: "Supercharge your apps with Redis: caching, sessions, queues, pub/sub, and Lua scripting." },
  { id: 62, title: "Microservices with Spring Boot", category: "Web Dev", price: 1399, originalPrice: 3799, rating: 4.7, reviews: 1234, students: 9900, duration: "44h", lessons: 178, level: "Advanced", tags: ["Spring Boot", "Java", "Microservices"], description: "Build production microservices with Spring Boot, service discovery, circuit breakers, and distributed tracing." },
  { id: 63, title: "iOS SwiftUI Advanced", category: "Mobile", price: 1499, originalPrice: 3999, rating: 4.8, reviews: 1098, students: 8800, duration: "40h", lessons: 165, level: "Advanced", tags: ["SwiftUI", "Combine", "Core Data"], description: "Master SwiftUI with advanced animations, Combine reactive programming, and Core Data persistence." },
  { id: 64, title: "Capacitor Cross-Platform Apps", category: "Mobile", price: 999, originalPrice: 2699, rating: 4.7, reviews: 876, students: 6900, duration: "28h", lessons: 115, level: "Intermediate", tags: ["Capacitor", "Ionic", "PWA"], description: "Build web-native apps for iOS, Android, and desktop with Capacitor and modern web technologies." },
  { id: 65, title: "Stable Diffusion & ComfyUI", category: "AI/ML", price: 1299, originalPrice: 3499, rating: 4.9, reviews: 2876, students: 23400, duration: "30h", lessons: 125, level: "Intermediate", tags: ["Stable Diffusion", "ComfyUI", "LoRA"], description: "Master AI image generation: custom workflows, LoRA training, ControlNet, and automated pipelines." },
  { id: 66, title: "Fine-Tuning LLMs with LoRA", category: "AI/ML", price: 1799, originalPrice: 4799, rating: 4.9, reviews: 1876, students: 15100, duration: "32h", lessons: 132, level: "Advanced", tags: ["LoRA", "QLoRA", "PEFT"], description: "Fine-tune Llama, Mistral, and Gemma on custom datasets with parameter-efficient methods." },
  { id: 67, title: "Cybersecurity for Developers", category: "Cybersecurity", price: 999, originalPrice: 2699, rating: 4.8, reviews: 2341, students: 18800, duration: "24h", lessons: 98, level: "Beginner", tags: ["OWASP Top 10", "Secure Coding", "CSRF/XSS"], description: "Write secure code from day one. OWASP Top 10, injection attacks, authentication, and dependency scanning." },
  { id: 68, title: "Kubernetes Advanced Operators", category: "DevOps", price: 1699, originalPrice: 4499, rating: 4.8, reviews: 876, students: 6900, duration: "42h", lessons: 170, level: "Advanced", tags: ["Operators", "CRDs", "Helm"], description: "Build Kubernetes operators and controllers. Extend the platform with custom resources and automation." },
  { id: 69, title: "Service Mesh with Istio", category: "DevOps", price: 1499, originalPrice: 3999, rating: 4.7, reviews: 654, students: 5200, duration: "34h", lessons: 138, level: "Advanced", tags: ["Istio", "Envoy", "mTLS"], description: "Secure and observe microservices with Istio. Traffic management, mTLS, and distributed tracing." },
  { id: 70, title: "UI Animation with Framer Motion", category: "Design", price: 899, originalPrice: 2399, rating: 4.9, reviews: 2109, students: 17100, duration: "20h", lessons: 82, level: "Intermediate", tags: ["Framer Motion", "GSAP", "React"], description: "Create fluid, delightful UI animations with Framer Motion and GSAP. Gestures, spring physics, and more." },
  { id: 71, title: "Accessibility & Inclusive Design", category: "Design", price: 799, originalPrice: 1999, rating: 4.8, reviews: 1456, students: 11600, duration: "18h", lessons: 75, level: "Beginner", tags: ["a11y", "WCAG", "ARIA"], description: "Design and build products for everyone. WCAG compliance, screen reader support, and keyboard navigation." },
  { id: 72, title: "Three.js & WebGL", category: "Web Dev", price: 1299, originalPrice: 3499, rating: 4.9, reviews: 2341, students: 18900, duration: "40h", lessons: 162, level: "Advanced", tags: ["Three.js", "WebGL", "3D Web"], description: "Build immersive 3D experiences in the browser with Three.js, shaders, and physics simulations." },
  { id: 73, title: "Astro & Content-Driven Websites", category: "Web Dev", price: 899, originalPrice: 2399, rating: 4.8, reviews: 1234, students: 9900, duration: "22h", lessons: 90, level: "Intermediate", tags: ["Astro", "Islands Architecture", "SSG"], description: "Build blazing-fast content sites with Astro. Zero-JS by default, islands architecture, and CMS integration." },
  { id: 74, title: "Remix Full Stack Framework", category: "Web Dev", price: 1099, originalPrice: 2999, rating: 4.8, reviews: 1098, students: 8700, duration: "28h", lessons: 115, level: "Intermediate", tags: ["Remix", "Nested Routing", "Edge"], description: "Build full-stack web apps with Remix: nested routing, optimistic UI, and edge-first deployment." },
  { id: 75, title: "Elixir & Phoenix LiveView", category: "Web Dev", price: 1199, originalPrice: 3199, rating: 4.8, reviews: 765, students: 6100, duration: "36h", lessons: 148, level: "Intermediate", tags: ["Elixir", "Phoenix", "LiveView"], description: "Build real-time collaborative apps with Elixir and Phoenix LiveView. Fault-tolerant and massively concurrent." },
  { id: 76, title: "OpenAI API & GPT-4 Apps", category: "AI/ML", price: 1099, originalPrice: 2999, rating: 4.9, reviews: 3456, students: 28100, duration: "22h", lessons: 90, level: "Beginner", tags: ["OpenAI", "GPT-4", "Function Calling"], description: "Build AI-powered applications with the OpenAI API: chatbots, agents, voice apps, and vision models." },
  { id: 77, title: "AutoML & No-Code AI", category: "AI/ML", price: 899, originalPrice: 2399, rating: 4.7, reviews: 1234, students: 9800, duration: "18h", lessons: 72, level: "Beginner", tags: ["AutoML", "Vertex AI", "Google AutoML"], description: "Train and deploy ML models without writing code. AutoML, Vertex AI, and enterprise AI platforms." },
  { id: 78, title: "Data Structures & Algorithms", category: "Web Dev", price: 1299, originalPrice: 3499, rating: 4.9, reviews: 5321, students: 42100, duration: "60h", lessons: 245, level: "Intermediate", tags: ["DSA", "LeetCode", "System Design"], description: "Crack any coding interview. Trees, graphs, dynamic programming, and system design for top tech companies." },
  { id: 79, title: "System Design Interviews", category: "Web Dev", price: 1499, originalPrice: 3999, rating: 4.9, reviews: 3421, students: 27800, duration: "35h", lessons: 142, level: "Advanced", tags: ["System Design", "Scalability", "Distributed Systems"], description: "Design systems like Netflix, Uber, and WhatsApp. Master scalability, CAP theorem, and distributed architecture." },
  { id: 80, title: "MongoDB & NoSQL Mastery", category: "Web Dev", price: 999, originalPrice: 2699, rating: 4.7, reviews: 1456, students: 11700, duration: "28h", lessons: 115, level: "Intermediate", tags: ["MongoDB", "Aggregation", "Atlas"], description: "Master MongoDB: schema design, aggregation pipelines, indexing strategies, and MongoDB Atlas cloud." },
  { id: 81, title: "Figma to React — Design Handoff", category: "Design", price: 899, originalPrice: 2399, rating: 4.9, reviews: 1876, students: 15300, duration: "22h", lessons: 90, level: "Intermediate", tags: ["Figma", "React", "Storybook"], description: "Bridge design and development: extract Figma designs to pixel-perfect React components with Storybook." },
  { id: 82, title: "Video Game Marketing & Monetization", category: "Game Dev", price: 999, originalPrice: 2699, rating: 4.6, reviews: 654, students: 5200, duration: "20h", lessons: 82, level: "Beginner", tags: ["Game Marketing", "App Store Optimization", "In-App Purchases"], description: "Launch, market, and monetize your games. App store optimization, ad monetization, and player retention." },
  { id: 83, title: "Godot 4 Game Engine", category: "Game Dev", price: 1099, originalPrice: 2999, rating: 4.8, reviews: 1234, students: 9900, duration: "36h", lessons: 148, level: "Beginner", tags: ["Godot", "GDScript", "2D/3D"], description: "Build 2D and 3D games with the free, open-source Godot 4 engine and its Python-like GDScript." },
  { id: 84, title: "Quantum Computing Foundations", category: "AI/ML", price: 1999, originalPrice: 5299, rating: 4.8, reviews: 543, students: 4300, duration: "40h", lessons: 162, level: "Advanced", tags: ["Qiskit", "Quantum Gates", "Quantum ML"], description: "Explore quantum computing with IBM Qiskit. Quantum circuits, algorithms, and quantum machine learning." },
  { id: 85, title: "Edge Computing & IoT", category: "Cloud", price: 1399, originalPrice: 3799, rating: 4.7, reviews: 765, students: 6100, duration: "34h", lessons: 138, level: "Intermediate", tags: ["IoT", "Edge AI", "Raspberry Pi"], description: "Deploy ML models at the edge. IoT device programming, MQTT protocols, and TensorFlow Lite." },
  { id: 86, title: "Serverless Architecture", category: "Cloud", price: 1199, originalPrice: 3199, rating: 4.8, reviews: 1456, students: 11600, duration: "28h", lessons: 115, level: "Intermediate", tags: ["AWS Lambda", "Serverless", "Event-Driven"], description: "Build zero-ops applications with AWS Lambda, API Gateway, DynamoDB, and serverless frameworks." },
  { id: 87, title: "Web Performance Engineering", category: "Web Dev", price: 1099, originalPrice: 2999, rating: 4.9, reviews: 1876, students: 15200, duration: "24h", lessons: 98, level: "Advanced", tags: ["Core Web Vitals", "Performance", "Lighthouse"], description: "Optimize every millisecond: Core Web Vitals, lazy loading, caching, CDN strategies, and runtime performance." },
  { id: 88, title: "Product Management for Tech", category: "Design", price: 1299, originalPrice: 3499, rating: 4.8, reviews: 1654, students: 13300, duration: "30h", lessons: 122, level: "Intermediate", tags: ["Product Management", "OKRs", "Roadmapping"], description: "Transition to product management or level up. User research, roadmapping, metrics, and working with engineers." },
  { id: 89, title: "Micro Frontends Architecture", category: "Web Dev", price: 1199, originalPrice: 3199, rating: 4.7, reviews: 876, students: 6900, duration: "30h", lessons: 122, level: "Advanced", tags: ["Module Federation", "Micro Frontends", "Webpack"], description: "Scale frontend development across teams with micro frontends and Webpack Module Federation." },
  { id: 90, title: "PostgreSQL Deep Dive", category: "Data Science", price: 1099, originalPrice: 2999, rating: 4.9, reviews: 2341, students: 18900, duration: "34h", lessons: 138, level: "Intermediate", tags: ["PostgreSQL", "Query Optimization", "Extensions"], description: "Master PostgreSQL: advanced indexing, query plans, partitioning, logical replication, and pg_stat." },
  { id: 91, title: "Apache Airflow & Data Pipelines", category: "Data Science", price: 1499, originalPrice: 3999, rating: 4.8, reviews: 987, students: 7900, duration: "36h", lessons: 148, level: "Advanced", tags: ["Airflow", "DAGs", "ETL"], description: "Orchestrate complex data workflows with Apache Airflow. Build, schedule, and monitor production ETL pipelines." },
  { id: 92, title: "dbt & Modern Data Stack", category: "Data Science", price: 1299, originalPrice: 3499, rating: 4.8, reviews: 1098, students: 8700, duration: "28h", lessons: 115, level: "Intermediate", tags: ["dbt", "Snowflake", "Data Modeling"], description: "Transform data in the warehouse with dbt. Data modeling best practices, testing, and documentation." },
  { id: 93, title: "Solana Development with Rust", category: "Blockchain", price: 1999, originalPrice: 5299, rating: 4.7, reviews: 543, students: 4300, duration: "44h", lessons: 178, level: "Advanced", tags: ["Solana", "Anchor", "SPL Tokens"], description: "Build high-performance dApps on Solana with Rust and the Anchor framework." },
  { id: 94, title: "Zero Knowledge Proofs", category: "Blockchain", price: 1899, originalPrice: 4999, rating: 4.7, reviews: 432, students: 3400, duration: "40h", lessons: 162, level: "Advanced", tags: ["ZK Proofs", "ZK-SNARKs", "circom"], description: "Understand and implement zero-knowledge proofs. Build privacy-preserving applications on Ethereum." },
  { id: 95, title: "Product Design Sprint", category: "Design", price: 1099, originalPrice: 2999, rating: 4.8, reviews: 1456, students: 11600, duration: "20h", lessons: 82, level: "Beginner", tags: ["Design Sprint", "Prototyping", "User Testing"], description: "Run Google Design Sprints to solve big problems fast. Ideation, prototyping, and user testing in 5 days." },
  { id: 96, title: "Creative Coding with p5.js", category: "Web Dev", price: 799, originalPrice: 1999, rating: 4.9, reviews: 1654, students: 13300, duration: "22h", lessons: 90, level: "Beginner", tags: ["p5.js", "Generative Art", "Creative Code"], description: "Make art with code. Generative art, data visualization, and interactive digital experiences with p5.js." },
  { id: 97, title: "WebXR — AR & VR Development", category: "Web Dev", price: 1399, originalPrice: 3799, rating: 4.8, reviews: 876, students: 6900, duration: "36h", lessons: 148, level: "Intermediate", tags: ["WebXR", "AR.js", "A-Frame"], description: "Build augmented and virtual reality experiences for the web. No app store required." },
  { id: 98, title: "Agile & Scrum for Tech Teams", category: "Design", price: 799, originalPrice: 1999, rating: 4.8, reviews: 2341, students: 18800, duration: "16h", lessons: 65, level: "Beginner", tags: ["Agile", "Scrum", "Kanban"], description: "Lead agile teams with confidence. Sprint planning, retrospectives, story points, and servant leadership." },
  { id: 99, title: "API Security & OAuth 2.0", category: "Cybersecurity", price: 1199, originalPrice: 3199, rating: 4.8, reviews: 1234, students: 9900, duration: "28h", lessons: 115, level: "Intermediate", tags: ["OAuth", "JWT", "API Security"], description: "Secure your APIs with OAuth 2.0, OpenID Connect, JWT, and modern authentication patterns." },
  { id: 100, title: "Tech Entrepreneurship & Startup", category: "Design", price: 1299, originalPrice: 3499, rating: 4.9, reviews: 2109, students: 17100, duration: "30h", lessons: 122, level: "Beginner", tags: ["Startups", "Fundraising", "Product-Market Fit"], description: "Launch your tech startup. Idea validation, MVP building, fundraising, and scaling from zero to traction." },
  { id: 101, title: "Docker Deep Dive", category: "DevOps", price: 999, originalPrice: 2699, rating: 4.9, reviews: 2876, students: 23400, duration: "24h", lessons: 98, level: "Intermediate", tags: ["Docker", "Compose", "Registry"], description: "Master Docker from basics to production: multi-stage builds, compose, volumes, networking, and Docker Hub." },
  { id: 102, title: "GitHub Actions & GitOps", category: "DevOps", price: 1099, originalPrice: 2999, rating: 4.8, reviews: 1876, students: 15200, duration: "26h", lessons: 108, level: "Intermediate", tags: ["GitHub Actions", "GitOps", "ArgoCD"], description: "Automate your entire software lifecycle with GitHub Actions, reusable workflows, and ArgoCD GitOps." },
];

const COURSES = RAW_COURSES.map((c, i) => ({
  ...c,
  image: COURSE_IMAGES[i % COURSE_IMAGES.length],
  instructor: INSTRUCTORS[i % INSTRUCTORS.length],
  accent: ACCENTS[i % ACCENTS.length],
  enrolled: false,
  progress: 0,
}));

// ─── UTILITY ──────────────────────────────────────────────────────────────────
function Stars({ rating }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <svg key={n} width="11" height="11" viewBox="0 0 24 24"
          fill={n <= Math.floor(rating) ? "var(--gold)" : n - 0.5 <= rating ? "url(#half)" : "none"}
          stroke="var(--gold)" strokeWidth="2" style={{ flexShrink: 0 }}>
          <defs>
            <linearGradient id="half"><stop offset="50%" stopColor="var(--gold)" /><stop offset="50%" stopColor="transparent" /></linearGradient>
          </defs>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  );
}

function ProgressBar({ value, color }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 99, height: 4, overflow: "hidden" }}>
      <div style={{
        width: `${value}%`, height: "100%", borderRadius: 99,
        background: `linear-gradient(90deg, ${color || "var(--gold)"}, ${color ? color + "aa" : "var(--gold2)"})`,
        transition: "width 0.6s ease",
      }} />
    </div>
  );
}

// ─── FOOTER LINK MAP ──────────────────────────────────────────────────────────
const FOOTER_LINK_MAP = {
  "Web Dev": { action: "category", value: "Web Dev" },
  "AI/ML": { action: "category", value: "AI/ML" },
  "Design": { action: "category", value: "Design" },
  "Mobile": { action: "category", value: "Mobile" },
  "DevOps": { action: "category", value: "DevOps" },
  "Cloud": { action: "category", value: "Cloud" },
  "About Us": { action: "page", value: "about" },
  "Careers": { action: "modal", value: "careers" },
  "Blog": { action: "modal", value: "blog" },
  "Press": { action: "modal", value: "press" },
  "Partners": { action: "modal", value: "partners" },
  "Help Center": { action: "modal", value: "help" },
  "Community": { action: "modal", value: "community" },
  "Refund Policy": { action: "modal", value: "refund" },
  "Privacy Policy": { action: "modal", value: "privacy" },
  "Terms": { action: "modal", value: "terms" },
};

// ─── ANIMATED BACKGROUND ──────────────────────────────────────────────────────
function AnimatedBackground() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 60% at 20% 0%, rgba(139,92,246,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 100%, rgba(201,168,76,0.08) 0%, transparent 60%)",
      }} />
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.6 }} />
      <div style={{
        position: "absolute", width: 700, height: 700,
        left: "60%", top: "-20%", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)",
        animation: "float1 20s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", width: 500, height: 500,
        left: "-10%", top: "30%", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)",
        animation: "float2 25s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", width: 400, height: 400,
        left: "40%", top: "60%", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(20,184,166,0.05) 0%, transparent 70%)",
        animation: "drift 18s ease-in-out infinite",
      }} />
      {[700, 550, 400].map((size, i) => (
        <div key={i} style={{
          position: "absolute",
          width: size, height: size,
          left: "50%", top: "10%",
          transform: "translate(-50%, 0)",
          borderRadius: "50%",
          border: `1px solid rgba(201,168,76,${0.04 - i * 0.01})`,
          animation: `${i % 2 === 0 ? "spin-slow" : "spin-rev"} ${30 + i * 15}s linear infinite`,
        }}>
          <div style={{
            position: "absolute", top: -3, left: "50%",
            width: 6, height: 6, borderRadius: "50%",
            background: i === 0 ? "var(--gold)" : i === 1 ? "var(--purple)" : "var(--teal)",
            boxShadow: `0 0 8px currentColor`,
            transform: "translateX(-50%)",
          }} />
        </div>
      ))}
      {/* Twinkling stars */}
      {[...Array(24)].map((_, i) => (
        <div key={`star-${i}`} className="star-twinkle" style={{
          position: "absolute",
          width: i % 3 === 0 ? 3 : 2, height: i % 3 === 0 ? 3 : 2,
          borderRadius: "50%",
          background: i % 4 === 0 ? "var(--gold)" : i % 4 === 1 ? "var(--purple2)" : i % 4 === 2 ? "var(--teal)" : "#fff",
          left: `${(i * 17 + 5) % 95}%`,
          top: `${(i * 13 + 8) % 90}%`,
          opacity: 0.3,
          "--dur": `${1.5 + (i % 5) * 0.7}s`,
          "--delay": `${(i * 0.3) % 3}s`,
        }} />
      ))}
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ page, setPage, user, cartCount, setCartOpen, searchQuery, setSearchQuery }) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e) => { if (megaRef.current && !megaRef.current.contains(e.target)) setMegaOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const MEGA_CATS = [
    { icon: "⚡", label: "Web Dev", desc: "React, Node, APIs", color: "#8b5cf6" },
    { icon: "🎨", label: "Design", desc: "Figma, UX, Branding", color: "#c9a84c" },
    { icon: "🤖", label: "AI/ML", desc: "TensorFlow, LLMs", color: "#14b8a6" },
    { icon: "📱", label: "Mobile", desc: "Flutter, React Native", color: "#f43f5e" },
    { icon: "🚀", label: "DevOps", desc: "Docker, Kubernetes", color: "#10b981" },
    { icon: "☁️", label: "Cloud", desc: "AWS, GCP, Azure", color: "#3b82f6" },
    { icon: "🎮", label: "Game Dev", desc: "Unity, Unreal", color: "#ec4899" },
    { icon: "⛓️", label: "Blockchain", desc: "Solidity, Web3", color: "#f59e0b" },
  ];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        height: "var(--nav-h)",
        background: scrolled ? "rgba(7,6,14,0.94)" : "rgba(7,6,14,0.5)",
        backdropFilter: "blur(32px)",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "1px solid rgba(255,255,255,0.04)",
        transition: "all 0.4s ease",
        animation: "nav-reveal 0.6s ease both",
        display: "flex", alignItems: "center",
        padding: "0 clamp(12px, 2vw, 32px)",
        gap: 20,
      }}>
        {/* Logo */}
        <button onClick={() => setPage("home")} style={{
          background: "none", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", gap: 10, flexShrink: 0,
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "linear-gradient(135deg, var(--gold), var(--purple))",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 900, color: "#fff",
            fontFamily: "'Playfair Display', serif",
            animation: "glow-breathe 4s ease-in-out infinite",
          }}>A</div>
          <div style={{ lineHeight: 1 }}>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700, fontSize: 17, letterSpacing: "0.02em",
              background: "linear-gradient(135deg, #fff, var(--gold))",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>APEX</span>
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300, fontSize: 11, letterSpacing: "0.25em",
              color: "var(--muted)", display: "block", textTransform: "uppercase",
              marginTop: -2,
            }}>Academy</span>
          </div>
        </button>

        {/* Search */}
        <div className="nav-search" style={{
          flex: 1, maxWidth: 380, margin: "0 auto",
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)",
          borderRadius: 12, display: "flex", alignItems: "center", padding: "0 14px",
          transition: "all 0.3s ease",
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); if (e.target.value) setPage("courses"); }}
            placeholder="Search 100+ courses…"
            style={{ background: "none", border: "none", outline: "none", color: "var(--text)", padding: "9px 12px", fontSize: 13, width: "100%", fontFamily: "'DM Sans', sans-serif" }}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} style={{ background: "none", border: "none", color: "var(--muted)", fontSize: 16, cursor: "pointer", padding: 0 }}>×</button>
          )}
        </div>

        {/* Nav Links */}
        <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {[["home", "Home"], ["about", "About Us"]].map(([id, label]) => (
            <button key={id} onClick={() => setPage(id)} style={{
              background: page === id ? "rgba(201,168,76,0.1)" : "none",
              border: page === id ? "1px solid rgba(201,168,76,0.3)" : "1px solid transparent",
              color: page === id ? "var(--gold2)" : "var(--muted)",
              borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 13,
              fontWeight: 500, transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif",
            }}>{label}</button>
          ))}

          {/* Courses with mega menu */}
          <div ref={megaRef} style={{ position: "relative" }}>
            <button
              onClick={() => setMegaOpen(o => !o)}
              onMouseEnter={() => setMegaOpen(true)}
              style={{
                background: (page === "courses" || megaOpen) ? "rgba(201,168,76,0.1)" : "none",
                border: (page === "courses" || megaOpen) ? "1px solid rgba(201,168,76,0.3)" : "1px solid transparent",
                color: (page === "courses" || megaOpen) ? "var(--gold2)" : "var(--muted)",
                borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 13,
                fontWeight: 500, transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif",
                display: "flex", alignItems: "center", gap: 5,
              }}>
              Courses
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                style={{ transform: megaOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s" }}>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <div className={`mega-menu ${megaOpen ? "open" : ""}`} onMouseLeave={() => setMegaOpen(false)}>
              <div style={{ marginBottom: 16 }}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, color: "var(--gold)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 2 }}>Browse by Category</p>
                <p style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>100+ courses across 12 disciplines</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {MEGA_CATS.map(cat => (
                  <button key={cat.label} onClick={() => { setPage("courses"); setMegaOpen(false); }}
                    style={{
                      background: "rgba(255,255,255,0.03)", border: `1px solid ${cat.color}18`,
                      borderRadius: 12, padding: "12px 10px", cursor: "pointer", textAlign: "left",
                      transition: "all 0.25s ease",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = `${cat.color}10`; e.currentTarget.style.borderColor = `${cat.color}44`; e.currentTarget.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = `${cat.color}18`; e.currentTarget.style.transform = "translateY(0)"; }}
                  >
                    <div style={{ fontSize: 20, marginBottom: 5 }}>{cat.icon}</div>
                    <div style={{ color: "var(--text)", fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", marginBottom: 2 }}>{cat.label}</div>
                    <div style={{ color: "var(--muted)", fontSize: 10, fontFamily: "'DM Sans', sans-serif" }}>{cat.desc}</div>
                  </button>
                ))}
              </div>
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>Can't decide? Browse all courses.</span>
                <button onClick={() => { setPage("courses"); setMegaOpen(false); }} style={{
                  background: "linear-gradient(135deg, var(--gold), var(--purple))",
                  border: "none", color: "#fff", borderRadius: 8, padding: "7px 16px",
                  fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                }}>View All →</button>
              </div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
          <button onClick={() => setCartOpen(true)} style={{
            position: "relative", background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.09)", borderRadius: 10,
            padding: "7px 12px", cursor: "pointer", color: "var(--text)",
            display: "flex", alignItems: "center", gap: 5, transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(201,168,76,0.1)"; e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"; }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && (
              <span style={{
                position: "absolute", top: -6, right: -6,
                background: "var(--rose)", color: "#fff",
                borderRadius: "50%", width: 17, height: 17,
                fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center",
                animation: "scaleIn 0.3s ease",
              }}>{cartCount}</span>
            )}
          </button>

          {user ? (
            <button onClick={() => setPage("dashboard")} style={{
              background: "linear-gradient(135deg, rgba(201,168,76,0.2), rgba(139,92,246,0.2))",
              border: "1px solid rgba(201,168,76,0.35)", color: "var(--gold2)", borderRadius: 10, padding: "7px 16px",
              cursor: "pointer", fontSize: 13, fontWeight: 600,
              display: "flex", alignItems: "center", gap: 8, fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 20px var(--gold-glow)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
            >
              <div style={{
                width: 20, height: 20, borderRadius: "50%",
                background: "linear-gradient(135deg, var(--gold), var(--purple))",
                fontSize: 10, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
              }}>{user.name[0]}</div>
              Dashboard
            </button>
          ) : (
            <button onClick={() => setPage("login")} className="btn-luxury" style={{
              background: "linear-gradient(135deg, var(--gold), #b8860b, var(--purple))",
              border: "none", color: "#fff", borderRadius: 10, padding: "8px 20px",
              cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 4px 20px var(--gold-glow)",
              letterSpacing: "0.02em",
            }}>Sign In</button>
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          position: "fixed", top: "var(--nav-h)", left: 0, right: 0, zIndex: 190,
          background: "rgba(7,6,14,0.98)", backdropFilter: "blur(32px)",
          borderBottom: "1px solid rgba(201,168,76,0.1)",
          padding: "20px", display: "flex", flexDirection: "column", gap: 8,
          animation: "fadeUp 0.3s ease",
        }}>
          {[["home", "Home"], ["courses", "Courses"], ["about", "About Us"]].map(([id, label]) => (
            <button key={id} onClick={() => { setPage(id); setMobileOpen(false); }} style={{
              background: page === id ? "rgba(201,168,76,0.1)" : "none",
              border: `1px solid ${page === id ? "rgba(201,168,76,0.3)" : "transparent"}`,
              color: page === id ? "var(--gold2)" : "var(--text)",
              borderRadius: 10, padding: "12px 16px", cursor: "pointer", fontSize: 15, fontWeight: 500,
              textAlign: "left", fontFamily: "'DM Sans', sans-serif",
            }}>{label}</button>
          ))}
        </div>
      )}
    </>
  );
}

// ─── CART DRAWER ──────────────────────────────────────────────────────────────
function CartDrawer({ cart, setCart, isOpen, setIsOpen, setPage, setShowConfirmation }) {
  const total = cart.reduce((s, c) => s + c.price, 0);
  const handleCheckout = () => { setIsOpen(false); setTimeout(() => setShowConfirmation(true), 300); };

  return (
    <>
      {isOpen && (
        <div onClick={() => setIsOpen(false)} style={{
          position: "fixed", inset: 0, zIndex: 300,
          background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)",
          animation: "fadeIn 0.2s ease",
        }} />
      )}
      <div className="cart-drawer" style={{
        position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 400,
        width: 420, background: "#0a0919",
        borderLeft: "1px solid rgba(201,168,76,0.15)",
        display: "flex", flexDirection: "column",
        transform: isOpen ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.45s cubic-bezier(0.34,1.2,0.64,1)",
        boxShadow: "-20px 0 60px rgba(0,0,0,0.6)",
      }}>
        <div style={{
          padding: "24px", borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: "var(--text)" }}>Your Cart</h3>
            <p style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{cart.length} {cart.length === 1 ? "course" : "courses"}</p>
          </div>
          <button onClick={() => setIsOpen(false)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, width: 32, height: 32, cursor: "pointer", color: "var(--muted)", fontSize: 16 }}>×</button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--muted)" }}>
              <div style={{ fontSize: 52, marginBottom: 16, opacity: 0.4 }}>🛒</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>Your cart is empty</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {cart.map(c => (
                <div key={c.id} style={{
                  display: "flex", gap: 14, alignItems: "center",
                  background: "rgba(255,255,255,0.03)", borderRadius: 12,
                  padding: "12px", border: "1px solid rgba(255,255,255,0.06)",
                }}>
                  <div style={{ width: 54, height: 40, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
                    <img src={c.image} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ color: "var(--text)", fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.title}</p>
                    <p style={{ color: "var(--gold)", fontSize: 13, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>₹{c.price.toLocaleString()}</p>
                  </div>
                  <button onClick={() => setCart(p => p.filter(x => x.id !== c.id))} style={{
                    background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.2)",
                    color: "var(--rose)", borderRadius: 6, width: 26, height: 26, cursor: "pointer", fontSize: 14, flexShrink: 0,
                  }}>×</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div style={{ padding: "20px 24px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ color: "var(--muted)", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>Subtotal</span>
              <span style={{ color: "var(--text)", fontSize: 16, fontWeight: 800, fontFamily: "'Playfair Display', serif" }}>₹{total.toLocaleString()}</span>
            </div>
            <button onClick={handleCheckout} className="btn-luxury" style={{
              width: "100%", background: "linear-gradient(135deg, var(--gold), #b8860b)",
              border: "none", color: "#000", borderRadius: 12, padding: "14px",
              cursor: "pointer", fontSize: 15, fontWeight: 800, fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 8px 30px var(--gold-glow)", letterSpacing: "0.02em",
            }}>
              Checkout · ₹{total.toLocaleString()}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ─── PURCHASE CONFIRMATION ────────────────────────────────────────────────────
function PurchaseConfirmation({ cart, setCourses, setCart, setVisible }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePay = () => {
    setStep(1);
    setTimeout(() => {
      setCourses(p => p.map(c => cart.find(x => x.id === c.id) ? { ...c, enrolled: true, progress: 0 } : c));
      setStep(2);
    }, 2000);
  };

  const handleDone = () => { setCart([]); setVisible(false); };
  const total = cart.reduce((s, c) => s + c.price, 0);

  if (step === 2) return (
    <div style={{ position: "fixed", inset: 0, zIndex: 600, background: "rgba(7,6,14,0.97)", backdropFilter: "blur(20px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {[...Array(20)].map((_, i) => (
        <div key={i} style={{
          position: "absolute", width: 8, height: 8, borderRadius: "50%",
          background: ["var(--gold)", "var(--purple)", "var(--teal)", "var(--rose)"][i % 4],
          left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
          animation: `confetti ${2 + Math.random() * 3}s ease ${Math.random() * 2}s both`,
          opacity: 0,
        }} />
      ))}
      <div style={{ textAlign: "center", animation: "scaleIn 0.5s cubic-bezier(0.34,1.2,0.64,1)", maxWidth: 440, padding: "0 24px" }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, var(--emerald), var(--teal))", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", boxShadow: "0 0 40px rgba(16,185,129,0.4)" }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="100">
            <polyline points="20 6 9 17 4 12" strokeDashoffset="100" style={{ animation: "checkmark 0.8s ease 0.4s forwards" }} />
          </svg>
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 900, color: "var(--text)", marginBottom: 10 }}>Welcome to APEX!</h1>
        <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.7, marginBottom: 28, fontFamily: "'DM Sans', sans-serif" }}>
          {cart.length} {cart.length === 1 ? "course has" : "courses have"} been unlocked. Your learning journey begins <strong style={{ color: "var(--gold)" }}>right now</strong>.
        </p>
        <button onClick={handleDone} className="btn-luxury" style={{
          background: "linear-gradient(135deg, var(--gold), #b8860b)",
          border: "none", color: "#000", borderRadius: 14, padding: "14px 40px",
          cursor: "pointer", fontSize: 16, fontWeight: 800, fontFamily: "'DM Sans', sans-serif",
          boxShadow: "0 8px 30px var(--gold-glow)",
        }}>Start Learning →</button>
      </div>
    </div>
  );

  if (step === 1) return (
    <div style={{ position: "fixed", inset: 0, zIndex: 600, background: "rgba(7,6,14,0.97)", backdropFilter: "blur(20px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", border: "3px solid transparent", borderTopColor: "var(--gold)", borderRightColor: "var(--purple)", animation: "spin-slow 1s linear infinite", margin: "0 auto 24px" }} />
        <p style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)", fontSize: 17, fontWeight: 700 }}>Processing Payment…</p>
      </div>
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 600, background: "rgba(7,6,14,0.97)", backdropFilter: "blur(20px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", overflowY: "auto" }}>
      <div style={{ maxWidth: 480, width: "100%", animation: "scaleIn 0.4s ease" }}>
        <button onClick={() => setVisible(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 13, display: "flex", alignItems: "center", gap: 6, marginBottom: 24, fontFamily: "'DM Sans', sans-serif" }}>← Back</button>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "var(--text)", marginBottom: 6 }}>Secure Checkout</h2>
        <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 28, fontFamily: "'DM Sans', sans-serif" }}>{cart.length} courses · ₹{total.toLocaleString()} total</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { label: "Cardholder Name", placeholder: "Rahul Sharma", value: name, set: setName },
            { label: "Card Number", placeholder: "4242 4242 4242 4242", value: cardNum, set: setCardNum },
          ].map(f => (
            <div key={f.label}>
              <label style={{ color: "var(--muted)", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>{f.label}</label>
              <input placeholder={f.placeholder} value={f.value} onChange={e => f.set(e.target.value)} style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 16px", color: "var(--text)", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
            </div>
          ))}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[{ label: "Expiry", placeholder: "MM / YY", value: expiry, set: setExpiry }, { label: "CVV", placeholder: "•••", value: cvv, set: setCvv }].map(f => (
              <div key={f.label}>
                <label style={{ color: "var(--muted)", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>{f.label}</label>
                <input placeholder={f.placeholder} value={f.value} onChange={e => f.set(e.target.value)} style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 16px", color: "var(--text)", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
              </div>
            ))}
          </div>
        </div>
        <div style={{ margin: "20px 0", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.18)", borderRadius: 14, padding: "16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "var(--muted)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>Subtotal</span>
            <span style={{ color: "var(--text)", fontSize: 13 }}>₹{total.toLocaleString()}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ color: "var(--muted)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>GST (18%)</span>
            <span style={{ color: "var(--text)", fontSize: 13 }}>₹{Math.round(total * 0.18).toLocaleString()}</span>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 10, display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text)", fontWeight: 700, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>Total</span>
            <span style={{ color: "var(--gold)", fontWeight: 900, fontSize: 20, fontFamily: "'Playfair Display', serif" }}>₹{Math.round(total * 1.18).toLocaleString()}</span>
          </div>
        </div>
        <button onClick={handlePay} className="btn-luxury" style={{
          width: "100%", background: "linear-gradient(135deg, var(--gold), #b8860b)",
          border: "none", color: "#000", borderRadius: 14, padding: "15px",
          cursor: "pointer", fontSize: 16, fontWeight: 800, fontFamily: "'DM Sans', sans-serif",
          boxShadow: "0 10px 40px var(--gold-glow)", marginBottom: 12,
        }}>
          🔒 Pay ₹{Math.round(total * 1.18).toLocaleString()} Securely
        </button>
        <p style={{ textAlign: "center", color: "var(--muted)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>256-bit SSL encryption · 30-day money-back guarantee</p>
      </div>
    </div>
  );
}

// ─── MARQUEE BAR ──────────────────────────────────────────────────────────────
function MarqueeBar() {
  const items = ["React", "Python", "AI/ML", "Blockchain", "Flutter", "AWS", "Unity", "Docker", "Figma", "TypeScript", "Rust", "Kubernetes"];
  const doubled = [...items, ...items];
  return (
    <div style={{
      background: "linear-gradient(90deg, rgba(201,168,76,0.06), rgba(139,92,246,0.06), rgba(201,168,76,0.06))",
      borderTop: "1px solid rgba(201,168,76,0.1)", borderBottom: "1px solid rgba(201,168,76,0.1)",
      overflow: "hidden", padding: "9px 0",
    }}>
      <div style={{ display: "flex", gap: 36, width: "max-content", animation: "marquee 30s linear infinite" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            color: i % 3 === 0 ? "var(--gold)" : i % 3 === 1 ? "var(--purple2)" : "var(--teal)",
            fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600,
            letterSpacing: "0.18em", whiteSpace: "nowrap",
            display: "flex", alignItems: "center", gap: 14, textTransform: "uppercase",
          }}>
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "currentColor", display: "inline-block", opacity: 0.6 }} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── COURSE CARD ──────────────────────────────────────────────────────────────
function CourseCard({ course, index = 0, setCourses, setSelected, cart, setCart }) {
  const [hovered, setHovered] = useState(false);
  const discount = Math.round((1 - course.price / course.originalPrice) * 100);
  const inCart = cart.some(c => c.id === course.id);

  const handleCart = (e) => {
    e.stopPropagation();
    if (inCart) setCart(p => p.filter(c => c.id !== course.id));
    else setCart(p => [...p, course]);
  };

  return (
    <div className="luxury-card" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onClick={() => setSelected && setSelected(course)}
      style={{
        background: hovered ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.025)",
        border: `1px solid ${hovered ? course.accent + "45" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 18, overflow: "hidden", cursor: "pointer",
        animation: `fadeUp 0.5s ease ${index * 0.05}s both`,
        position: "relative",
      }}>
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent, ${course.accent}, transparent)`,
        opacity: hovered ? 1 : 0, transition: "opacity 0.3s",
      }} />
      <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
        <img src={course.image} alt={course.title} style={{
          width: "100%", height: "100%", objectFit: "cover", opacity: 0.7,
          transform: hovered ? "scale(1.08)" : "scale(1)", transition: "transform 0.6s ease",
          filter: hovered ? "brightness(0.85)" : "brightness(0.7)",
        }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, #07060e 0%, transparent 55%)` }} />
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 0%, ${course.accent}15, transparent 70%)` }} />
        <div style={{ position: "absolute", top: 10, left: 10 }}>
          <span style={{
            background: course.accent + "20", border: `1px solid ${course.accent}50`,
            color: course.accent, borderRadius: 6, padding: "3px 9px",
            fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
            fontFamily: "'DM Sans', sans-serif",
          }}>{course.category}</span>
        </div>
        <div style={{
          position: "absolute", top: 10, right: 10,
          background: "rgba(16,185,129,0.9)", borderRadius: 6, padding: "3px 8px",
          fontSize: 10, fontWeight: 800, color: "#fff", fontFamily: "'DM Sans', sans-serif",
        }}>-{discount}%</div>
        {course.enrolled && (
          <div style={{ position: "absolute", bottom: 10, left: 10, right: 10 }}>
            <ProgressBar value={course.progress} color={course.accent} />
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, marginTop: 3, fontFamily: "'DM Sans', sans-serif" }}>{course.progress}% complete</div>
          </div>
        )}
      </div>
      <div style={{ padding: "14px 16px 16px" }}>
        <h3 style={{ color: "var(--text)", fontSize: 14, fontWeight: 600, margin: "0 0 4px", lineHeight: 1.4, fontFamily: "'DM Sans', sans-serif" }}>{course.title}</h3>
        <p style={{ color: "var(--muted)", fontSize: 11, margin: "0 0 8px", fontFamily: "'DM Sans', sans-serif" }}>{course.instructor}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 8 }}>
          <span style={{ color: "var(--gold)", fontWeight: 700, fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{course.rating}</span>
          <Stars rating={course.rating} />
          <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 10, fontFamily: "'DM Sans', sans-serif" }}>({course.reviews.toLocaleString()})</span>
        </div>
        <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
          {[`${course.lessons} lessons`, course.duration, course.level].map(t => (
            <span key={t} style={{ color: "var(--muted)", fontSize: 10, fontFamily: "'DM Sans', sans-serif" }}>· {t}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ color: "var(--gold2)", fontWeight: 800, fontSize: 17, fontFamily: "'Playfair Display', serif" }}>₹{course.price.toLocaleString()}</span>
            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 11, textDecoration: "line-through", fontFamily: "'DM Sans', sans-serif" }}>₹{course.originalPrice.toLocaleString()}</span>
          </div>
          <button onClick={handleCart} style={{
            background: inCart ? "rgba(16,185,129,0.15)" : `${course.accent}15`,
            border: `1px solid ${inCart ? "rgba(16,185,129,0.4)" : course.accent + "40"}`,
            color: inCart ? "var(--emerald)" : course.accent,
            borderRadius: 8, padding: "6px 12px", fontSize: 11, fontWeight: 700, cursor: "pointer",
            transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif",
          }}>
            {inCart ? "✓ Added" : "+ Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── COURSE SECTION ───────────────────────────────────────────────────────────
function CoursesSection({ title, courses, setPage, courses_all, setCourses, cart, setCart }) {
  const [selected, setSelected] = useState(null);
  if (selected) return <CourseDetailPage course={selected} courses={courses_all} setCourses={setCourses} onBack={() => setSelected(null)} cart={cart} setCart={setCart} />;
  return (
    <div style={{ padding: "4rem 0" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(8px, 1.5vw, 20px)", marginBottom: "2.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>{title}</h2>
          <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, var(--gold), transparent)" }} />
        </div>
        <button onClick={() => setPage("courses")} style={{
          background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)",
          color: "var(--gold2)", borderRadius: 8, padding: "7px 18px",
          cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
          transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(201,168,76,0.15)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(201,168,76,0.08)"; }}
        >View All →</button>
      </div>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(8px, 1.5vw, 20px)" }}>
      <div className="courses-section-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {courses.map((c, i) => (
          <CourseCard key={c.id} course={c} index={i} setCourses={setCourses} setSelected={setSelected} cart={cart} setCart={setCart} />
        ))}
      </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ setPage, courses, setCourses, cart, setCart }) {
  const [footerModal, setFooterModal] = useState(null);
  const [visible, setVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const featured = courses.slice(0, 6);
  const trending = [...courses].sort((a, b) => b.students - a.students).slice(0, 3);

  return (
    <div style={{ paddingTop: "var(--nav-h)", position: "relative" }}>
      {/* HERO */}
      <div style={{
        minHeight: "92vh", display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", position: "relative", overflow: "hidden", padding: "4rem clamp(12px, 2vw, 28px)",
      }}>
        {[
          { x: "10%", y: "25%", size: 8, color: "var(--gold)", delay: "0s" },
          { x: "85%", y: "20%", size: 6, color: "var(--purple2)", delay: "1s" },
          { x: "75%", y: "65%", size: 5, color: "var(--teal)", delay: "0.5s" },
          { x: "15%", y: "70%", size: 7, color: "var(--rose)", delay: "1.5s" },
        ].map((dot, i) => (
          <div key={i} style={{
            position: "absolute", left: dot.x, top: dot.y,
            width: dot.size, height: dot.size, borderRadius: "50%",
            background: dot.color, opacity: 0.6,
            boxShadow: `0 0 ${dot.size * 3}px ${dot.color}`,
            animation: `pulse-dot 3s ease-in-out ${dot.delay} infinite`,
          }} />
        ))}

        <div style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: 900 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: 99, padding: "7px 18px", marginBottom: 32,
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s ease",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--emerald)", display: "inline-block", animation: "pulse-dot 2s ease-in-out infinite" }} />
            <span style={{ color: "var(--gold)", fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.06em" }}>
              🇮🇳 India's Premium Tech Academy · 100+ Master Courses
            </span>
          </div>

          <h1 className="hero-headline" style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(3rem, 7vw, 5.8rem)",
            fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.01em",
            marginBottom: "1.5rem",
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.7s ease 0.1s",
          }}>
            <span style={{ color: "var(--text)" }}>Elevate Your</span>
            <br />
            <span className="gold-text">Craft. Build Legacy.</span>
          </h1>

          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "clamp(1.1rem, 2.5vw, 1.45rem)",
            color: "var(--muted)", maxWidth: 600, margin: "0 auto 2.5rem",
            lineHeight: 1.8,
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s ease 0.2s",
          }}>
            World-class mentors. Cinematic production. Career-transforming skills in AI, Design, Web, and beyond.
          </p>

          <div className="hero-ctas" style={{
            display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap",
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s ease 0.3s",
          }}>
            <button onClick={() => setPage("courses")} className="btn-luxury" style={{
              background: "linear-gradient(135deg, var(--gold), #b8860b, #a0740a)",
              border: "none", color: "#000", borderRadius: 12, padding: "15px 36px",
              cursor: "pointer", fontSize: 15, fontWeight: 800, fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 10px 40px var(--gold-glow)", letterSpacing: "0.04em",
            }}>
              Explore Courses →
            </button>
            <button onClick={() => setPage("about")} style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.12)",
              color: "var(--text)", borderRadius: 12, padding: "15px 36px",
              cursor: "pointer", fontSize: 15, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
              backdropFilter: "blur(10px)", transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "var(--gold2)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "var(--text)"; }}
            >
              About Us
            </button>
          </div>

          <div style={{
            display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap", marginTop: 40,
            opacity: visible ? 1 : 0, transition: "all 0.7s ease 0.45s",
          }}>
            {["🎓 120K+ Learners", "⭐ 4.8 Rating", "🏆 180+ Mentors", "💼 94% Placement"].map(t => (
              <span key={t} style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 6 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <MarqueeBar />

      {/* STATS */}
      <div ref={statsRef} style={{ padding: "5rem clamp(12px, 2vw, 28px)", maxWidth: 1400, margin: "0 auto" }}>
        <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {[
            { num: "120K+", label: "Learners Enrolled", icon: "🎓", color: "var(--gold)" },
            { num: "100+", label: "Master Courses", icon: "📚", color: "var(--purple2)" },
            { num: "180+", label: "Expert Mentors", icon: "👨‍🏫", color: "var(--teal)" },
            { num: "94%", label: "Placement Rate", icon: "🚀", color: "var(--emerald)" },
          ].map((s, i) => (
            <div key={s.label} style={{
              background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 18, padding: "2rem", position: "relative", overflow: "hidden",
              animation: statsVisible ? `fadeUp 0.6s ease ${i * 0.1}s both` : "none",
            }}>
              <div style={{ position: "absolute", top: -20, right: -20, fontSize: 80, opacity: 0.04 }}>{s.icon}</div>
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${s.color}, transparent)` }} />
              <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: "2.2rem", color: s.color, marginBottom: 4, animation: statsVisible ? `number-up 0.5s ease ${i * 0.1 + 0.3}s both` : "none" }}>{s.num}</div>
              <div style={{ color: "var(--muted)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <CoursesSection title="✦ Featured Courses" courses={featured} setPage={setPage} courses_all={courses} setCourses={setCourses} cart={cart} setCart={setCart} />

      {/* CATEGORIES */}
      <div style={{ padding: "4rem clamp(12px, 2vw, 28px)", maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Disciplines</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 700, color: "var(--text)" }}>
            Every Path to Mastery
          </h2>
        </div>
        <div className="category-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {[
            { cat: "Web Dev", icon: "⚡", color: "#8b5cf6", count: courses.filter(c => c.category === "Web Dev").length },
            { cat: "AI/ML", icon: "🤖", color: "#14b8a6", count: courses.filter(c => c.category === "AI/ML").length },
            { cat: "Design", icon: "🎨", color: "#c9a84c", count: courses.filter(c => c.category === "Design").length },
            { cat: "Mobile", icon: "📱", color: "#f43f5e", count: courses.filter(c => c.category === "Mobile").length },
            { cat: "DevOps", icon: "🚀", color: "#10b981", count: courses.filter(c => c.category === "DevOps").length },
            { cat: "Cloud", icon: "☁️", color: "#3b82f6", count: courses.filter(c => c.category === "Cloud").length },
            { cat: "Game Dev", icon: "🎮", color: "#ec4899", count: courses.filter(c => c.category === "Game Dev").length },
            { cat: "Blockchain", icon: "⛓️", color: "#f59e0b", count: courses.filter(c => c.category === "Blockchain").length },
          ].map(({ cat, icon, color, count }, i) => (
            <button key={cat} onClick={() => setPage("courses")} style={{
              background: "rgba(255,255,255,0.025)", border: `1px solid ${color}18`,
              borderRadius: 14, padding: "1.2rem 0.8rem", cursor: "pointer", textAlign: "center",
              transition: "all 0.3s cubic-bezier(0.34,1.2,0.64,1)",
              animation: `fadeUp 0.5s ease ${i * 0.06}s both`,
            }}
              onMouseEnter={e => { e.currentTarget.style.background = `${color}10`; e.currentTarget.style.borderColor = `${color}40`; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 16px 40px ${color}20`; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.025)"; e.currentTarget.style.borderColor = `${color}18`; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ fontSize: 26, marginBottom: 8 }}>{icon}</div>
              <div style={{ color: "var(--text)", fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", marginBottom: 3 }}>{cat}</div>
              <div style={{ color: color, fontSize: 11, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{count} courses</div>
            </button>
          ))}
        </div>
      </div>

      <CoursesSection title="🔥 Trending Now" courses={trending} setPage={setPage} courses_all={courses} setCourses={setCourses} cart={cart} setCart={setCart} />

      {/* TESTIMONIALS */}
      <div style={{ padding: "5rem clamp(12px, 2vw, 28px)", maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Success Stories</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 700, color: "var(--text)" }}>
            Real Transformations
          </h2>
          <p style={{ color: "var(--muted)", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.15rem", marginTop: 10 }}>
            Join 120,000+ learners who changed their careers forever.
          </p>
        </div>
        <div className="testimonials-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {[
            { name: "Ananya R.", role: "Now at Google", text: "APEX completely transformed my trajectory. Got placed at Google within 3 months. The Full-Stack course was production-quality from day one.", avatar: "AR", rating: 5, color: "#8b5cf6" },
            { name: "Kunal M.", role: "ML Engineer at Flipkart", text: "The AI/ML courses here are genuinely world-class. Went from zero ML knowledge to deploying transformer models in production.", avatar: "KM", rating: 5, color: "#c9a84c" },
            { name: "Divya S.", role: "Senior Designer at Razorpay", text: "The design curriculum is unmatched. Real client briefs, industry mentors, and a portfolio that got me 12 interview calls.", avatar: "DS", rating: 5, color: "#14b8a6" },
            { name: "Rithvik P.", role: "DevOps at Swiggy", text: "Kubernetes felt impossible until APEX. Now I'm managing 200+ pods in production with total confidence.", avatar: "RP", rating: 5, color: "#f43f5e" },
            { name: "Meghna J.", role: "Game Dev at InMobi", text: "I shipped my first game on the Play Store with 50K+ downloads thanks to the Unity course. Aditya's teaching is phenomenal.", avatar: "MJ", rating: 5, color: "#10b981" },
            { name: "Saurabh V.", role: "Blockchain Dev at Polygon", text: "APEX's Solidity curriculum is better than most bootcamps at 10x the price. Absolute game-changer for my career.", avatar: "SV", rating: 5, color: "#f59e0b" },
          ].map((t, i) => (
            <div key={i} className="luxury-card" style={{
              background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 20, padding: "1.8rem", position: "relative",
              animation: `fadeUp 0.5s ease ${i * 0.08}s both`,
            }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${t.color}, transparent)` }} />
              <div style={{ fontSize: 36, color: t.color, opacity: 0.3, position: "absolute", top: 14, right: 14, fontFamily: "'Playfair Display', serif", lineHeight: 1 }}>"</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${t.color}, ${t.color}66)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 800, color: "#fff", fontSize: 13, flexShrink: 0,
                  boxShadow: `0 0 15px ${t.color}44`,
                  fontFamily: "'DM Sans', sans-serif",
                }}>{t.avatar}</div>
                <div>
                  <div style={{ color: "var(--text)", fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>{t.name}</div>
                  <div style={{ color: t.color, fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>{t.role}</div>
                </div>
              </div>
              <Stars rating={t.rating} />
              <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.75, marginTop: 10, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>{t.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA BANNER */}
      <div style={{ padding: "3rem 2rem 6rem", maxWidth: 1400, margin: "0 auto" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(139,92,246,0.06))",
          border: "1px solid rgba(201,168,76,0.2)", borderRadius: 24,
          padding: "4rem 3rem", textAlign: "center", position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.03, backgroundImage: "radial-gradient(circle, rgba(201,168,76,0.4) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
          <div style={{ position: "absolute", top: -1, left: "20%", right: "20%", height: 2, background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>Limited Seats Available</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900, color: "var(--text)", marginBottom: 12 }}>
            Ready to Build Your Legacy?
          </h2>
          <p style={{ color: "var(--muted)", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.2rem", marginBottom: 32 }}>
            Join 120,000+ learners. 30-day money-back guarantee. No questions asked.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
            <button onClick={() => setPage("courses")} className="btn-luxury" style={{
              background: "linear-gradient(135deg, var(--gold), #b8860b)",
              border: "none", color: "#000", borderRadius: 12, padding: "16px 44px",
              cursor: "pointer", fontSize: 16, fontWeight: 800, fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 10px 50px var(--gold-glow)", letterSpacing: "0.03em",
            }}>Browse All Courses →</button>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 14 }}>📞</span>
              <span style={{ color: "var(--gold2)", fontSize: 14, fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>+91 7795227061</span>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "3rem clamp(12px, 2vw, 28px) 2rem", background: "rgba(0,0,0,0.3)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: "3rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg, var(--gold), var(--purple))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 900, color: "#fff", fontFamily: "'Playfair Display', serif" }}>A</div>
                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16, color: "var(--text)" }}>APEX Academy</span>
              </div>
              <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif", maxWidth: 240 }}>
                India's premium platform for tech mastery. World-class instruction, real-world projects, life-changing careers.
              </p>
              <div style={{ marginTop: 16 }}>
                <span style={{ color: "var(--gold2)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>📞 +91 7795227061</span>
              </div>
            </div>
            {[
              { title: "Courses", links: [
                { label: "Web Dev", action: () => setPage("courses") },
                { label: "AI/ML", action: () => setPage("courses") },
                { label: "Design", action: () => setPage("courses") },
                { label: "Mobile", action: () => setPage("courses") },
                { label: "DevOps", action: () => setPage("courses") },
                { label: "Cloud", action: () => setPage("courses") },
              ]},
              { title: "Company", links: [
                { label: "About Us", action: () => setPage("about") },
                { label: "Careers", action: () => setFooterModal("careers") },
                { label: "Blog", action: () => setFooterModal("blog") },
                { label: "Press", action: () => setFooterModal("press") },
                { label: "Partners", action: () => setFooterModal("partners") },
              ]},
              { title: "Support", links: [
                { label: "Help Center", action: () => setFooterModal("help") },
                { label: "Community", action: () => setFooterModal("community") },
                { label: "Refund Policy", action: () => setFooterModal("refund") },
                { label: "Privacy Policy", action: () => setFooterModal("privacy") },
                { label: "Terms", action: () => setFooterModal("terms") },
              ]},
            ].map(col => (
              <div key={col.title}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700, color: "var(--gold)", marginBottom: 16, letterSpacing: "0.05em" }}>{col.title}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {col.links.map(({ label, action }) => (
                    <button key={label} onClick={action} style={{
                      background: "none", border: "none", padding: 0, textAlign: "left",
                      color: "var(--muted)", fontSize: 13, fontFamily: "'DM Sans', sans-serif",
                      cursor: "pointer", transition: "all 0.2s", width: "fit-content",
                      position: "relative",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.color = "var(--gold2)"; e.currentTarget.style.transform = "translateX(4px)"; }}
                      onMouseLeave={e => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.transform = "translateX(0)"; }}
                    >{label}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <p style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>© 2025 APEX Academy. All rights reserved.</p>
            <span style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>Made with ❤️ in India</span>
          </div>
        </div>
      </footer>
      {footerModal && <FooterModal type={footerModal} onClose={() => setFooterModal(null)} />}
    </div>
  );
}

// ─── FOOTER MODAL ─────────────────────────────────────────────────────────────
const FOOTER_MODAL_CONTENT = {
  careers: { title: "Careers at APEX", emoji: "🚀", body: "We're building the future of tech education in India. Join our team of passionate educators, engineers, and designers. We're hiring across engineering, curriculum design, marketing, and student success. Send your resume to careers@apexacademy.in" },
  blog: { title: "APEX Blog", emoji: "✍️", body: "Deep dives, tutorials, career stories, and industry insights from our instructors and community. Topics include AI/ML trends, web development, career switching, and how our students landed jobs at top companies. Visit blog.apexacademy.in" },
  press: { title: "Press & Media", emoji: "📰", body: "APEX Academy has been featured in The Economic Times, YourStory, TechCrunch India, and Inc42. For press inquiries, interviews, or media kits, contact press@apexacademy.in" },
  partners: { title: "Partner with APEX", emoji: "🤝", body: "We partner with 200+ tech companies for placement drives, hackathons, and curriculum co-creation. If you're a company looking to hire skilled developers, or an organization looking to upskill your team, reach out at partners@apexacademy.in" },
  help: { title: "Help Center", emoji: "💬", body: "Our support team is available 9AM–9PM IST, 7 days a week. For technical issues, course access problems, or billing queries, reach us at:\n\n📧 support@apexacademy.in\n📞 +91 7795227061\n\nAverage response time: under 2 hours." },
  community: { title: "APEX Community", emoji: "👥", body: "Join 2,00,000+ learners in our exclusive Discord community. Get help from peers, share projects, join study groups, participate in weekly coding challenges, and network with alumni at top companies." },
  refund: { title: "Refund Policy", emoji: "💳", body: "We offer a 30-day money-back guarantee on all courses. If you're not completely satisfied with your purchase, contact us within 30 days for a full refund — no questions asked. Refunds are processed within 5–7 business days to your original payment method." },
  privacy: { title: "Privacy Policy", emoji: "🔒", body: "Your privacy matters deeply to us. We collect only the data necessary to deliver our service. We never sell your data to third parties. All data is encrypted in transit and at rest. You have the right to request deletion of your account and data at any time." },
  terms: { title: "Terms of Service", emoji: "📋", body: "By using APEX Academy, you agree to our terms: You may not share account credentials or course content. All course materials are for personal, non-commercial use. Certificates are issued upon course completion. We reserve the right to update these terms with notice." },
};

function FooterModal({ type, onClose }) {
  const content = FOOTER_MODAL_CONTENT[type];
  if (!content) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", animation: "fadeIn 0.2s ease" }}>
      <div onClick={e => e.stopPropagation()} style={{
        maxWidth: 500, width: "100%",
        background: "rgba(13,11,26,0.98)", backdropFilter: "blur(40px)",
        border: "1px solid rgba(201,168,76,0.2)", borderRadius: 24,
        padding: "2.5rem", animation: "scaleIn 0.35s cubic-bezier(0.34,1.2,0.64,1)",
        boxShadow: "0 40px 80px rgba(0,0,0,0.7), 0 0 40px rgba(201,168,76,0.06)",
        position: "relative",
      }}>
        <div style={{ position: "absolute", top: 0, left: "15%", right: "15%", height: 1, background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
        <div style={{ fontSize: 36, marginBottom: 12, textAlign: "center" }}>{content.emoji}</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--text)", textAlign: "center", marginBottom: 16 }}>{content.title}</h2>
        <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.8, fontFamily: "'DM Sans', sans-serif", whiteSpace: "pre-line" }}>{content.body}</p>
        <button onClick={onClose} className="btn-luxury" style={{
          marginTop: 24, width: "100%",
          background: "linear-gradient(135deg, var(--gold), #b8860b)",
          border: "none", color: "#000", borderRadius: 12, padding: "12px",
          cursor: "pointer", fontSize: 14, fontWeight: 800, fontFamily: "'DM Sans', sans-serif",
          boxShadow: "0 8px 25px var(--gold-glow)",
        }}>Got it ✓</button>
      </div>
    </div>
  );
}

// ─── ABOUT US PAGE ────────────────────────────────────────────────────────────
function AboutPage({ setPage }) {
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("story");

  useEffect(() => { setTimeout(() => setVisible(true), 60); }, []);

  const team = [
    { name: "Arjun Mehta", role: "Founder & CEO", bio: "Ex-Google engineer with 12 years in SWE. Built APEX to democratize world-class tech education across India.", avatar: "AM", color: "#c9a84c", expertise: "Full-Stack, System Design" },
    { name: "Priya Sharma", role: "Chief Learning Officer", bio: "Former IIT professor turned edtech pioneer. Designed APEX's pedagogy from cognitive science principles.", avatar: "PS", color: "#8b5cf6", expertise: "Curriculum Design, AI/ML" },
    { name: "Vikram Singh", role: "CTO", bio: "15 years in enterprise software. Led engineering at Flipkart and Razorpay before joining APEX.", avatar: "VS", color: "#14b8a6", expertise: "Cloud, DevOps, Architecture" },
    { name: "Meera Krishnan", role: "Head of Design", bio: "Award-winning designer from NID Ahmedabad. Shapes every pixel of the APEX learning experience.", avatar: "MK", color: "#f43f5e", expertise: "UX/UI, Brand Identity" },
    { name: "Aditya Rao", role: "Lead Instructor — AI/ML", bio: "PhD in Machine Learning from IISc. Published researcher with 30+ papers. Makes complex AI beautifully simple.", avatar: "AR", color: "#10b981", expertise: "TensorFlow, PyTorch, LLMs" },
    { name: "Kavya Nair", role: "Head of Placements", bio: "Built placement pipelines at 3 top edtech firms. Partners personally with 200+ tech companies for our students.", avatar: "KN", color: "#f59e0b", expertise: "Career Strategy, Hiring" },
  ];

  const values = [
    { icon: "🎯", title: "Excellence First", desc: "We refuse to ship mediocre content. Every course undergoes rigorous review by 3 senior engineers before launch.", color: "#c9a84c" },
    { icon: "🌍", title: "Accessible Mastery", desc: "World-class education shouldn't cost a fortune. Our pricing is designed to be life-changing, not life-draining.", color: "#8b5cf6" },
    { icon: "🤝", title: "Real Mentorship", desc: "Not just video lectures — our instructors hold live sessions, answer questions, and review your actual code.", color: "#14b8a6" },
    { icon: "🚀", title: "Career Outcomes", desc: "We measure success by job offers, salary hikes, and startups launched — not just course completions.", color: "#10b981" },
    { icon: "🔬", title: "Always Current", desc: "Tech moves fast. Our curriculum is updated monthly to reflect the exact tools used in production today.", color: "#f43f5e" },
    { icon: "🏆", title: "Community Power", desc: "Join a Discord of 120K+ learners, study groups, hackathons, and lifetime alumni networks.", color: "#f59e0b" },
  ];

  const milestones = [
    { year: "2019", event: "APEX Founded", desc: "Started with 5 courses in a Bangalore apartment", color: "#c9a84c" },
    { year: "2020", event: "10K Learners", desc: "Crossed 10,000 students during the pandemic shift to online learning", color: "#8b5cf6" },
    { year: "2021", event: "Series A — ₹50Cr", desc: "Raised Series A from Sequoia India and Matrix Partners", color: "#14b8a6" },
    { year: "2022", event: "Placement Cell Launched", desc: "94% placement rate achieved in first year of dedicated placement program", color: "#10b981" },
    { year: "2023", event: "100K+ Learners", desc: "Reached milestone of 100,000 learners across 28 Indian states", color: "#f43f5e" },
    { year: "2024", event: "Global Expansion", desc: "Now serving learners in UAE, Singapore, UK, and USA", color: "#f59e0b" },
  ];

  return (
    <div style={{ paddingTop: "var(--nav-h)", minHeight: "100vh" }}>
      {/* HERO */}
      <div style={{
        position: "relative", overflow: "hidden",
        padding: "5rem clamp(12px, 2vw, 28px) 4rem",
        background: "linear-gradient(160deg, rgba(139,92,246,0.08) 0%, transparent 50%, rgba(201,168,76,0.05) 100%)",
        borderBottom: "1px solid rgba(201,168,76,0.1)",
      }}>
        {/* Decorative rings */}
        {[300, 200, 120].map((size, i) => (
          <div key={i} style={{
            position: "absolute", right: -size / 3, top: "50%",
            width: size, height: size, borderRadius: "50%",
            border: `1px solid rgba(201,168,76,${0.06 - i * 0.015})`,
            transform: "translateY(-50%)",
            animation: `${i % 2 === 0 ? "spin-slow" : "spin-rev"} ${20 + i * 10}s linear infinite`,
            pointerEvents: "none",
          }} />
        ))}

        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.3)",
            borderRadius: 99, padding: "6px 18px", marginBottom: 28,
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s ease",
          }}>
            <span style={{ color: "var(--purple2)", fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.06em" }}>
              ✦ Our Story & Mission
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 900, lineHeight: 1.1, marginBottom: "1.5rem",
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s ease 0.1s",
          }}>
            <span style={{ color: "var(--text)" }}>Built by Engineers,</span><br />
            <span className="shimmer-text">For Engineers.</span>
          </h1>

          <p style={{
            fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic",
            fontSize: "clamp(1.1rem, 2.2vw, 1.4rem)",
            color: "var(--muted)", maxWidth: 680, margin: "0 auto",
            lineHeight: 1.8,
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s ease 0.2s",
          }}>
            APEX Academy was born from a simple frustration — the best tech education was locked behind expensive bootcamps, bad mentors, and outdated curricula. We decided to fix that.
          </p>

          <div style={{
            display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap", marginTop: 48,
            opacity: visible ? 1 : 0, transition: "all 0.7s ease 0.35s",
          }}>
            {[
              { num: "120K+", label: "Learners", icon: "🎓" },
              { num: "94%", label: "Placement Rate", icon: "💼" },
              { num: "₹8.5L", label: "Avg. Salary Hike", icon: "📈" },
              { num: "4.8★", label: "Course Rating", icon: "⭐" },
            ].map(s => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 900, color: "var(--gold)", lineHeight: 1 }}>{s.num}</div>
                <div style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "flex", gap: 0, borderBottom: "1px solid rgba(255,255,255,0.06)", marginTop: 40, overflowX: "auto" }}>
          {[["story", "Our Story"], ["team", "The Team"], ["values", "Our Values"], ["timeline", "Journey"]].map(([id, label]) => (
            <button key={id} onClick={() => setActiveTab(id)} style={{
              background: "none",
              border: "none",
              borderBottom: activeTab === id ? "2px solid var(--gold)" : "2px solid transparent",
              color: activeTab === id ? "var(--gold2)" : "var(--muted)",
              padding: "14px 24px", cursor: "pointer", fontSize: 14, fontWeight: 600,
              letterSpacing: "0.04em", fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.25s", whiteSpace: "nowrap",
            }}>{label}</button>
          ))}
        </div>

        {/* OUR STORY TAB */}
        {activeTab === "story" && (
          <div style={{ padding: "3rem 0", animation: "fadeUp 0.5s ease" }}>
            <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
              <div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>The Beginning</p>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 700, color: "var(--text)", marginBottom: 20, lineHeight: 1.2 }}>
                  From a Bangalore Apartment to 120,000 Learners
                </h2>
                <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.85, fontFamily: "'DM Sans', sans-serif", marginBottom: 20 }}>
                  In 2019, Arjun Mehta quit his senior engineering role at Google to answer one question: <em style={{ color: "var(--text)" }}>Why is world-class tech education still a privilege?</em>
                </p>
                <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.85, fontFamily: "'DM Sans', sans-serif", marginBottom: 20 }}>
                  He assembled a small team of engineers and designers who shared his obsession — not just to teach technology, but to teach it the way it's actually done at top companies. No fluff, no generic tutorials. Real production code, real architecture decisions, real careers.
                </p>
                <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.85, fontFamily: "'DM Sans', sans-serif" }}>
                  Today, APEX has transformed over 120,000 careers across India and beyond. Our learners work at Google, Amazon, Flipkart, Razorpay, CRED, and dozens of funded startups they built themselves.
                </p>

                <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button onClick={() => setPage("courses")} className="btn-luxury" style={{
                    background: "linear-gradient(135deg, var(--gold), #b8860b)",
                    border: "none", color: "#000", borderRadius: 10, padding: "12px 28px",
                    cursor: "pointer", fontSize: 14, fontWeight: 800, fontFamily: "'DM Sans', sans-serif",
                    boxShadow: "0 8px 30px var(--gold-glow)",
                  }}>Explore Courses →</button>
                  <button onClick={() => setPage("login")} style={{
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                    color: "var(--text)", borderRadius: 10, padding: "12px 28px",
                    cursor: "pointer", fontSize: 14, fontFamily: "'DM Sans', sans-serif",
                    transition: "all 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "var(--gold2)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--text)"; }}
                  >Join Free</button>
                </div>
              </div>

              <div style={{ position: "relative" }}>
                {/* Decorative card stack */}
                <div style={{ position: "relative", padding: "20px" }}>
                  <div style={{
                    position: "absolute", inset: 0, borderRadius: 20,
                    background: "linear-gradient(135deg, rgba(201,168,76,0.06), rgba(139,92,246,0.04))",
                    border: "1px solid rgba(201,168,76,0.12)", transform: "rotate(3deg)",
                  }} />
                  <div style={{
                    position: "relative", background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(201,168,76,0.2)", borderRadius: 20,
                    padding: "2rem",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
                  }}>
                    <div style={{ fontSize: 36, marginBottom: 16 }}>🇮🇳</div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--gold)", marginBottom: 8 }}>Our Mission</h3>
                    <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif" }}>
                      To make every Indian engineer globally competitive by giving them the exact skills, projects, and mentors that FAANG engineers use — at a fraction of the cost.
                    </p>
                    <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                      <p style={{ color: "var(--text)", fontSize: 13, fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", lineHeight: 1.6 }}>
                        "We don't just teach coding. We build engineers who think in systems, design for scale, and ship with confidence."
                      </p>
                      <p style={{ color: "var(--gold)", fontSize: 12, fontFamily: "'DM Sans', sans-serif", marginTop: 10, fontWeight: 600 }}>— Arjun Mehta, Founder</p>
                    </div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
                  {[
                    { icon: "🏢", label: "Bangalore HQ", sub: "Since 2019" },
                    { icon: "🌐", label: "5 Countries", sub: "Global reach" },
                    { icon: "🎓", label: "180+ Mentors", sub: "Industry experts" },
                    { icon: "⚡", label: "Monthly Updates", sub: "Always current" },
                  ].map(item => (
                    <div key={item.label} style={{
                      background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: 12, padding: "14px",
                      transition: "all 0.3s ease",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = "rgba(201,168,76,0.05)"; e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.025)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
                    >
                      <div style={{ fontSize: 20, marginBottom: 6 }}>{item.icon}</div>
                      <div style={{ color: "var(--text)", fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{item.label}</div>
                      <div style={{ color: "var(--muted)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TEAM TAB */}
        {activeTab === "team" && (
          <div style={{ padding: "3rem 0", animation: "fadeUp 0.5s ease" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>The Minds Behind APEX</h2>
              <p style={{ color: "var(--muted)", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.1rem" }}>
                Engineers, designers, and educators who refused to settle for less.
              </p>
            </div>
            <div className="team-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
              {team.map((member, i) => (
                <div key={member.name} className="team-card" style={{
                  background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 20, padding: "2rem", position: "relative", overflow: "hidden",
                  animation: `fadeUp 0.5s ease ${i * 0.08}s both`,
                }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${member.color}, transparent)` }} />
                  <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: `radial-gradient(circle, ${member.color}10, transparent 70%)` }} />

                  <div className="team-avatar" style={{
                    width: 64, height: 64, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${member.color}, ${member.color}66)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 900, color: "#fff", fontSize: 20,
                    fontFamily: "'Playfair Display', serif",
                    marginBottom: 16,
                    boxShadow: `0 0 20px ${member.color}44`,
                  }}>{member.avatar}</div>

                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>{member.name}</h3>
                  <p style={{ color: member.color, fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", marginBottom: 12, letterSpacing: "0.04em" }}>{member.role}</p>
                  <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.65, fontFamily: "'DM Sans', sans-serif", marginBottom: 14 }}>{member.bio}</p>
                  <div style={{
                    background: `${member.color}10`, border: `1px solid ${member.color}25`,
                    borderRadius: 8, padding: "6px 12px",
                    display: "inline-block",
                  }}>
                    <span style={{ color: member.color, fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>⚡ {member.expertise}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VALUES TAB */}
        {activeTab === "values" && (
          <div style={{ padding: "3rem 0", animation: "fadeUp 0.5s ease" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>What We Stand For</h2>
              <p style={{ color: "var(--muted)", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.1rem" }}>
                Six principles that guide every decision at APEX.
              </p>
            </div>
            <div className="values-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {values.map((v, i) => (
                <div key={v.title} className="about-value-card" style={{
                  background: "rgba(255,255,255,0.025)", border: `1px solid ${v.color}15`,
                  borderRadius: 20, padding: "2rem", position: "relative", overflow: "hidden",
                  animation: `fadeUp 0.5s ease ${i * 0.08}s both`,
                  cursor: "default",
                }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, transparent, ${v.color}, transparent)` }} />
                  <div style={{ position: "absolute", bottom: -40, right: -40, width: 140, height: 140, borderRadius: "50%", background: `radial-gradient(circle, ${v.color}08, transparent)` }} />
                  <div style={{ fontSize: 36, marginBottom: 16 }}>{v.icon}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700, color: "var(--text)", marginBottom: 10 }}>{v.title}</h3>
                  <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif" }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TIMELINE TAB */}
        {activeTab === "timeline" && (
          <div style={{ padding: "3rem 0", animation: "fadeUp 0.5s ease", maxWidth: 700, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>Our Journey</h2>
              <p style={{ color: "var(--muted)", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.1rem" }}>
                Six years of building, growing, and changing lives.
              </p>
            </div>
            <div style={{ position: "relative" }}>
              {/* Timeline line */}
              <div style={{ position: "absolute", left: 28, top: 0, bottom: 0, width: 1, background: "linear-gradient(180deg, transparent, var(--gold), transparent)" }} />

              <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                {milestones.map((m, i) => (
                  <div key={m.year} style={{ display: "flex", gap: 24, alignItems: "flex-start", animation: `fadeUp 0.5s ease ${i * 0.1}s both` }}>
                    {/* Dot */}
                    <div style={{
                      width: 56, height: 56, borderRadius: "50%", flexShrink: 0,
                      background: `linear-gradient(135deg, ${m.color}, ${m.color}66)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "'DM Sans', sans-serif", fontWeight: 900, fontSize: 13, color: "#fff",
                      boxShadow: `0 0 20px ${m.color}44`,
                      position: "relative", zIndex: 1,
                    }}>{m.year.slice(2)}</div>

                    <div style={{
                      flex: 1, background: "rgba(255,255,255,0.025)",
                      border: `1px solid ${m.color}25`, borderRadius: 16, padding: "1.2rem",
                      transition: "all 0.3s ease",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = `${m.color}08`; e.currentTarget.style.borderColor = `${m.color}50`; e.currentTarget.style.transform = "translateX(6px)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.025)"; e.currentTarget.style.borderColor = `${m.color}25`; e.currentTarget.style.transform = "translateX(0)"; }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <span style={{ color: m.color, fontSize: 11, fontWeight: 700, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.1em" }}>{m.year}</span>
                        <div style={{ flex: 1, height: 1, background: `${m.color}30` }} />
                      </div>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>{m.event}</h3>
                      <p style={{ color: "var(--muted)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CTA */}
      <div style={{ padding: "4rem clamp(12px, 2vw, 28px) 6rem", maxWidth: 1400, margin: "0 auto" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(139,92,246,0.08), rgba(201,168,76,0.06))",
          border: "1px solid rgba(139,92,246,0.2)", borderRadius: 24,
          padding: "3.5rem", textAlign: "center", position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -1, left: "25%", right: "25%", height: 2, background: "linear-gradient(90deg, transparent, var(--purple), transparent)" }} />
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 900, color: "var(--text)", marginBottom: 12 }}>
            Join the APEX Family
          </h2>
          <p style={{ color: "var(--muted)", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.15rem", marginBottom: 28 }}>
            120,000+ learners can't be wrong. Start your journey today — free.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setPage("login")} className="btn-luxury" style={{
              background: "linear-gradient(135deg, var(--purple), #6d28d9)",
              border: "none", color: "#fff", borderRadius: 12, padding: "14px 36px",
              cursor: "pointer", fontSize: 15, fontWeight: 800, fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 8px 30px rgba(139,92,246,0.4)",
            }}>Join Free →</button>
            <button onClick={() => setPage("courses")} style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
              color: "var(--text)", borderRadius: 12, padding: "14px 36px",
              cursor: "pointer", fontSize: 15, fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "var(--gold2)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--text)"; }}
            >Browse Courses</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── COURSES PAGE ─────────────────────────────────────────────────────────────
function CoursesPage({ courses, setCourses, setPage, searchQuery, setSearchQuery, cart, setCart }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [levelFilter, setLevelFilter] = useState("All");

  const filtered = courses
    .filter(c => activeCategory === "All" || c.category === activeCategory)
    .filter(c => levelFilter === "All" || c.level === levelFilter)
    .filter(c =>
      !searchQuery ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "popular") return b.students - a.students;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price_low") return a.price - b.price;
      if (sortBy === "price_high") return b.price - a.price;
      if (sortBy === "newest") return b.id - a.id;
      return 0;
    });

  if (selectedCourse) return <CourseDetailPage course={selectedCourse} courses={courses} setCourses={setCourses} onBack={() => setSelectedCourse(null)} cart={cart} setCart={setCart} />;

  return (
    <div style={{ paddingTop: "calc(var(--nav-h) + 20px)", minHeight: "100vh", padding: "calc(var(--nav-h) + 20px) 2rem 4rem" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ marginBottom: "2.5rem" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>Library</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>
            All Courses
          </h1>
          <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, var(--gold), transparent)" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 28, alignItems: "start" }}>
          <div className="sidebar-filter" style={{
            background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 18, padding: "1.5rem", position: "sticky", top: "calc(var(--nav-h) + 20px)",
          }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700, color: "var(--gold)", marginBottom: "1.2rem", letterSpacing: "0.08em" }}>Filters</p>
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ color: "var(--muted)", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>Category</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {CATEGORIES.map(cat => (
                  <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                    background: activeCategory === cat ? "rgba(201,168,76,0.1)" : "none",
                    border: activeCategory === cat ? "1px solid rgba(201,168,76,0.3)" : "1px solid transparent",
                    color: activeCategory === cat ? "var(--gold2)" : "var(--muted)",
                    borderRadius: 8, padding: "5px 10px", cursor: "pointer", fontSize: 12,
                    fontWeight: activeCategory === cat ? 600 : 400, textAlign: "left",
                    transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}>
                    {cat}
                    <span style={{ fontSize: 10, opacity: 0.5 }}>{cat === "All" ? courses.length : courses.filter(c => c.category === cat).length}</span>
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ color: "var(--muted)", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>Level</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {["All", "Beginner", "Intermediate", "Advanced"].map(l => (
                  <button key={l} onClick={() => setLevelFilter(l)} style={{
                    background: levelFilter === l ? "rgba(139,92,246,0.1)" : "none",
                    border: levelFilter === l ? "1px solid rgba(139,92,246,0.3)" : "1px solid transparent",
                    color: levelFilter === l ? "var(--purple2)" : "var(--muted)",
                    borderRadius: 8, padding: "5px 10px", cursor: "pointer", fontSize: 12,
                    fontWeight: levelFilter === l ? 600 : 400, textAlign: "left",
                    transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif",
                  }}>{l}</button>
                ))}
              </div>
            </div>
            {(activeCategory !== "All" || levelFilter !== "All") && (
              <button onClick={() => { setActiveCategory("All"); setLevelFilter("All"); }} style={{
                width: "100%", background: "rgba(244,63,94,0.08)", border: "1px solid rgba(244,63,94,0.2)",
                color: "var(--rose)", borderRadius: 8, padding: "7px", cursor: "pointer",
                fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
              }}>× Clear Filters</button>
            )}
          </div>

          <div>
            <div className="filter-bar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", gap: 12 }}>
              <p style={{ color: "var(--muted)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>
                <strong style={{ color: "var(--text)" }}>{filtered.length}</strong> courses found
              </p>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
                color: "var(--text)", borderRadius: 10, padding: "8px 14px",
                fontSize: 12, outline: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              }}>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
                <option value="price_low">Price: Low → High</option>
                <option value="price_high">Price: High → Low</option>
              </select>
            </div>
            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "5rem clamp(12px, 2vw, 28px)", color: "var(--muted)" }}>
                <div style={{ fontSize: 52, marginBottom: 16, opacity: 0.3 }}>🔍</div>
                <h3 style={{ color: "var(--text)", fontFamily: "'Playfair Display', serif", marginBottom: 8 }}>No Results Found</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>Try different keywords or clear your filters</p>
              </div>
            ) : (
              <div className="courses-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
                {filtered.map((c, i) => (
                  <CourseCard key={c.id} course={c} index={i % 9} setCourses={setCourses} setSelected={setSelectedCourse} cart={cart} setCart={setCart} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── COURSE DETAIL PAGE ───────────────────────────────────────────────────────
function CourseDetailPage({ course, courses, setCourses, onBack, cart, setCart }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [hoveredSection, setHoveredSection] = useState(null);
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(course.enrolled);
  const discount = Math.round((1 - course.price / course.originalPrice) * 100);
  const inCart = cart.some(c => c.id === course.id);

  const handleEnroll = () => {
    setEnrolling(true);
    setTimeout(() => {
      setCourses(p => p.map(c => c.id === course.id ? { ...c, enrolled: true, progress: 0 } : c));
      setEnrolled(true); setEnrolling(false);
    }, 1200);
  };

  const handleCart = () => {
    if (inCart) setCart(p => p.filter(c => c.id !== course.id));
    else setCart(p => [...p, course]);
  };

  const curriculum = [
    { title: "Module 1: Foundations & Environment Setup", lessons: 12, topics: ["Installing & configuring your dev environment", "Understanding the core architecture", "Your first project: Hello, World done right", "Git workflow for professional teams", "Code style, linting, and formatting"] },
    { title: "Module 2: Core Concepts Deep Dive", lessons: 18, topics: ["Data structures you'll actually use in production", "State management patterns explained", "Async/await and error handling mastery", "Testing strategy: unit vs integration", "Performance profiling your first bottleneck"] },
    { title: "Module 3: Advanced Patterns & Architecture", lessons: 22, topics: ["Design patterns used at Google & Amazon", "Microservices vs monolith: when to choose", "Database schema design for scale", "Caching strategies: Redis in depth", "Event-driven architecture deep dive"] },
    { title: "Module 4: Real-World Projects", lessons: 28, topics: ["Building a full e-commerce backend", "Implementing auth with JWT & OAuth2", "File upload & CDN integration", "WebSockets for real-time features", "Payment gateway integration (Razorpay)"] },
    { title: "Module 5: Performance & Optimization", lessons: 16, topics: ["Load testing with k6 and Artillery", "Database query optimization", "Frontend bundle analysis & splitting", "Image optimization at scale", "Core Web Vitals in depth"] },
    { title: "Module 6: Deployment & Production", lessons: 14, topics: ["Docker containerization from scratch", "CI/CD with GitHub Actions", "AWS deployment strategies", "Monitoring with Grafana & Prometheus", "Zero-downtime deployment patterns"] },
  ];

  return (
    <div style={{ paddingTop: "var(--nav-h)", minHeight: "100vh" }}>
      <div style={{
        background: `linear-gradient(150deg, rgba(7,6,14,0.97), rgba(7,6,14,0.85)), url(${course.image})`,
        backgroundSize: "cover", backgroundPosition: "center",
        borderBottom: `1px solid ${course.accent}20`, padding: "3rem 2rem 0",
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <button onClick={onBack} style={{
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
            color: "var(--muted)", borderRadius: 8, padding: "7px 14px", cursor: "pointer",
            fontSize: 12, marginBottom: 24, fontFamily: "'DM Sans', sans-serif",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "var(--gold2)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "var(--muted)"; }}
          >← Back</button>

          <div className="detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 48 }}>
            <div>
              <span style={{
                background: course.accent + "18", border: `1px solid ${course.accent}44`,
                color: course.accent, borderRadius: 6, padding: "3px 10px",
                fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                display: "inline-block", marginBottom: 16, fontFamily: "'DM Sans', sans-serif",
              }}>{course.category}</span>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 700, color: "var(--text)", lineHeight: 1.2, marginBottom: 14 }}>{course.title}</h1>
              <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.7, marginBottom: 18, fontFamily: "'DM Sans', sans-serif" }}>{course.description}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Stars rating={course.rating} />
                  <span style={{ color: "var(--gold)", fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>{course.rating}</span>
                  <span style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>({course.reviews.toLocaleString()} reviews)</span>
                </div>
                <span style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>· {course.students.toLocaleString()} students</span>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {course.tags.map(t => (
                  <span key={t} className="tag-luxe">{t}</span>
                ))}
              </div>
              <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 14, fontFamily: "'DM Sans', sans-serif" }}>
                Instructor: <span style={{ color: course.accent, fontWeight: 600 }}>{course.instructor}</span>
              </p>
            </div>

            {/* Price Card */}
            <div style={{
              background: "rgba(13,11,26,0.9)", backdropFilter: "blur(24px)",
              border: `1px solid ${course.accent}30`, borderRadius: 20, padding: "1.8rem",
              position: "sticky", top: "calc(var(--nav-h) + 16px)", alignSelf: "start",
              boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 30px ${course.accent}10`,
            }}>
              <div style={{ aspectRatio: "16/9", borderRadius: 12, overflow: "hidden", marginBottom: 18 }}>
                <img src={course.image} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8 }} alt="" />
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.9rem", color: "var(--gold2)" }}>₹{course.price.toLocaleString()}</span>
                <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 14, textDecoration: "line-through", fontFamily: "'DM Sans', sans-serif" }}>₹{course.originalPrice.toLocaleString()}</span>
                <span style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", color: "var(--emerald)", borderRadius: 6, padding: "1px 8px", fontSize: 11, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>{discount}% OFF</span>
              </div>
              <p style={{ color: "var(--muted)", fontSize: 11, marginBottom: 18, fontFamily: "'DM Sans', sans-serif" }}>⏰ Limited-time offer</p>
              {enrolled ? (
                <div style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 12, padding: "12px", textAlign: "center", marginBottom: 12 }}>
                  <p style={{ color: "var(--emerald)", fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>✓ Enrolled — Go to Dashboard</p>
                  <ProgressBar value={course.progress} color="var(--emerald)" />
                </div>
              ) : (
                <>
                  <button onClick={handleCart} className="btn-luxury" style={{
                    width: "100%", marginBottom: 10,
                    background: inCart ? "rgba(16,185,129,0.15)" : `${course.accent}18`,
                    border: `1px solid ${inCart ? "rgba(16,185,129,0.4)" : course.accent + "50"}`,
                    color: inCart ? "var(--emerald)" : course.accent,
                    borderRadius: 12, padding: "12px", cursor: "pointer", fontSize: 14,
                    fontWeight: 700, fontFamily: "'DM Sans', sans-serif",
                  }}>{inCart ? "✓ Added to Cart" : "+ Add to Cart"}</button>
                  <button onClick={handleEnroll} disabled={enrolling} className="btn-luxury" style={{
                    width: "100%",
                    background: "linear-gradient(135deg, var(--gold), #b8860b)",
                    border: "none", color: "#000", borderRadius: 12, padding: "13px",
                    cursor: enrolling ? "not-allowed" : "pointer", fontSize: 14, fontWeight: 800,
                    fontFamily: "'DM Sans', sans-serif", boxShadow: "0 8px 30px var(--gold-glow)",
                  }}>{enrolling ? "Enrolling…" : "Enroll Now"}</button>
                </>
              )}
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { icon: "📚", text: `${course.lessons} lessons` },
                  { icon: "⏱", text: course.duration + " of content" },
                  { icon: "📶", text: course.level },
                  { icon: "🏆", text: "Certificate of completion" },
                  { icon: "🔄", text: "Lifetime access" },
                ].map(item => (
                  <div key={item.text} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 14 }}>{item.icon}</span>
                    <span style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 0, borderBottom: "1px solid rgba(255,255,255,0.06)", marginTop: 32 }}>
            {["overview", "curriculum", "reviews"].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                background: "none",
                border: "none",
                borderBottom: activeTab === tab ? `2px solid var(--gold)` : "2px solid transparent",
                color: activeTab === tab ? "var(--gold2)" : "var(--muted)",
                padding: "14px 20px", cursor: "pointer", fontSize: 13, fontWeight: 600,
                textTransform: "capitalize", letterSpacing: "0.04em", fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
              }}>{tab}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "2.5rem clamp(12px, 2vw, 28px)" }}>
        {activeTab === "overview" && (
          <div style={{ maxWidth: 700, animation: "fadeUp 0.4s ease" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700, color: "var(--text)", marginBottom: 16 }}>What You'll Learn</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 28 }}>
              {["Build real-world projects used by top companies", "Master industry-standard tools and workflows", "Deploy production applications from scratch", "Code review techniques used at FAANG", "Advanced patterns & architecture principles", "Career guidance and portfolio development"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <span style={{ color: "var(--gold)", fontSize: 14, flexShrink: 0, marginTop: 1 }}>✦</span>
                  <span style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{item}</span>
                </div>
              ))}
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700, color: "var(--text)", marginBottom: 16 }}>Prerequisites</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Basic computer literacy", "A passion for building great software", "No prior experience required for beginner courses"].map(p => (
                <div key={p} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--gold)", display: "inline-block", flexShrink: 0 }} />
                  <span style={{ color: "var(--muted)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>{p}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "curriculum" && (
          <div style={{ maxWidth: 700, animation: "fadeUp 0.4s ease" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <p style={{ color: "var(--muted)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>{course.lessons} lessons · {course.duration} total</p>
              <span style={{ color: "var(--gold)", fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 6, padding: "3px 10px" }}>
                Hover to preview
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {curriculum.map((sec, i) => (
                <div key={i} className="curriculum-row" style={{
                  background: hoveredSection === i ? "rgba(201,168,76,0.04)" : "rgba(255,255,255,0.025)",
                  border: `1px solid ${hoveredSection === i ? "rgba(201,168,76,0.25)" : "rgba(255,255,255,0.06)"}`,
                  borderRadius: 12, overflow: "hidden",
                }}
                  onMouseEnter={() => setHoveredSection(i)}
                  onMouseLeave={() => setHoveredSection(null)}
                >
                  <div style={{
                    padding: "14px 16px", cursor: "default",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: "50%",
                        background: hoveredSection === i ? "linear-gradient(135deg, var(--gold), #b8860b)" : "rgba(255,255,255,0.06)",
                        color: hoveredSection === i ? "#000" : "var(--muted)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 800, flexShrink: 0, fontFamily: "'DM Sans', sans-serif",
                        transition: "all 0.3s ease",
                        boxShadow: hoveredSection === i ? "0 0 12px var(--gold-glow)" : "none",
                      }}>{i + 1}</div>
                      <span style={{ color: hoveredSection === i ? "var(--text)" : "var(--muted)", fontSize: 13, fontWeight: hoveredSection === i ? 600 : 500, fontFamily: "'DM Sans', sans-serif", transition: "color 0.2s" }}>{sec.title}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                      <span style={{ color: "var(--muted)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>{sec.lessons} lessons</span>
                      <span style={{
                        color: hoveredSection === i ? "var(--gold)" : "var(--muted)",
                        transition: "all 0.3s ease",
                        display: "inline-block",
                        transform: hoveredSection === i ? "rotate(180deg)" : "rotate(0)",
                        fontSize: 12,
                      }}>▾</span>
                    </div>
                  </div>

                  {/* Auto-expand on hover */}
                  <div className={`curriculum-expand ${hoveredSection === i ? "open" : ""}`}>
                    <div style={{ padding: "0 16px 14px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                      {sec.topics.map((topic, j) => (
                        <div key={j} style={{
                          display: "flex", alignItems: "center", gap: 10, padding: "8px 0",
                          borderBottom: j < sec.topics.length - 1 ? "1px solid rgba(255,255,255,0.03)" : "none",
                          animation: hoveredSection === i ? `slideDown 0.3s ease ${j * 0.05}s both` : "none",
                        }}>
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)", opacity: 0.6, flexShrink: 0 }} />
                          <span style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif", flex: 1 }}>{topic}</span>
                          <span style={{ color: "var(--muted)", fontSize: 11, fontFamily: "'DM Sans', sans-serif", opacity: 0.5 }}>{8 + j * 3}:00</span>
                        </div>
                      ))}
                      {sec.lessons > 5 && (
                        <p style={{ color: "var(--gold)", fontSize: 11, textAlign: "center", marginTop: 10, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, opacity: 0.7 }}>
                          +{sec.lessons - 5} more lessons in full course
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div style={{ maxWidth: 680, animation: "fadeUp 0.4s ease" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 28, marginBottom: 32 }}>
              <div style={{ textAlign: "center", flexShrink: 0 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "4.5rem", fontWeight: 900, color: "var(--gold)", lineHeight: 1 }}>{course.rating}</div>
                <Stars rating={course.rating} />
                <div style={{ color: "var(--muted)", fontSize: 12, marginTop: 6, fontFamily: "'DM Sans', sans-serif" }}>Course Rating</div>
              </div>
              <div style={{ flex: 1 }}>
                {[5, 4, 3, 2, 1].map(n => (
                  <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 7 }}>
                    <span style={{ color: "var(--muted)", fontSize: 11, width: 8, fontFamily: "'DM Sans', sans-serif" }}>{n}</span>
                    <div style={{ flex: 1, background: "rgba(255,255,255,0.07)", borderRadius: 99, height: 5 }}>
                      <div style={{
                        width: n === 5 ? "72%" : n === 4 ? "18%" : n === 3 ? "6%" : "2%",
                        height: "100%", background: "linear-gradient(90deg, var(--gold), var(--gold2))", borderRadius: 99,
                        transition: "width 0.8s ease",
                      }} />
                    </div>
                    <span style={{ color: "var(--muted)", fontSize: 10, width: 28, fontFamily: "'DM Sans', sans-serif" }}>{n === 5 ? "72%" : n === 4 ? "18%" : n === 3 ? "6%" : "2%"}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
function LoginPage({ onLogin, setPage }) {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!email || !password) return;
    setLoading(true);
    const displayName = isSignup ? (name || "Learner") : (email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase()));
    setTimeout(() => { onLogin({ name: displayName, email }); setPage("dashboard"); setLoading(false); }, 1200);
  };

  return (
    <div style={{
      paddingTop: "var(--nav-h)", minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem",
      position: "relative", overflow: "hidden",
    }}>
      {/* Floating emojis */}
      {["🚀", "✨", "💡", "🎯", "⭐", "🔥", "💎", "🎓"].map((emoji, i) => (
        <div key={i} style={{
          position: "absolute",
          fontSize: 20 + (i % 3) * 8,
          left: `${(i * 13 + 5) % 90}%`,
          top: `${(i * 17 + 10) % 80}%`,
          animation: `float${i % 2 === 0 ? "1" : "2"} ${4 + (i % 3) * 2}s ease-in-out infinite`,
          animationDelay: `${i * 0.4}s`,
          opacity: 0.15,
          filter: "blur(0.5px)",
          pointerEvents: "none",
          userSelect: "none",
        }}>{emoji}</div>
      ))}
      <div style={{ position: "absolute", width: 400, height: 400, left: "50%", top: "50%", transform: "translate(-50%, -50%)", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.06), transparent 70%)", pointerEvents: "none" }} />
      <div style={{
        width: "100%", maxWidth: 420,
        background: "rgba(13,11,26,0.85)", backdropFilter: "blur(40px)",
        border: "1px solid rgba(201,168,76,0.2)",
        borderRadius: 24, padding: "2.8rem",
        animation: "scaleIn 0.4s cubic-bezier(0.34,1.2,0.64,1)",
        boxShadow: "0 40px 80px rgba(0,0,0,0.6), 0 0 60px rgba(201,168,76,0.08)",
        position: "relative",
      }}>
        <div style={{ position: "absolute", top: 0, left: "20%", right: "20%", height: 1, background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 16,
            background: "linear-gradient(135deg, var(--gold), var(--purple))",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 26, fontWeight: 900, color: "#fff",
            fontFamily: "'Playfair Display', serif",
            margin: "0 auto 16px",
            boxShadow: "0 0 40px var(--gold-glow), 0 0 80px rgba(139,92,246,0.2)",
            animation: "glow-breathe 3s ease-in-out infinite",
          }}>A</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.7rem", fontWeight: 700, color: "var(--text)", marginBottom: 6 }}>
            {isSignup ? (
              <span>Join <span className="gold-text">APEX</span> ✨</span>
            ) : (
              <span>Welcome Back <span style={{ animation: "wave 1s ease-in-out", display: "inline-block" }}>👋</span></span>
            )}
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 13, fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}>
            {isSignup ? "Begin your mastery journey today" : "Continue your path to excellence"}
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {isSignup && (
            <div>
              <label style={{ color: "var(--muted)", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 12, padding: "12px 16px", color: "var(--text)", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif", transition: "border-color 0.2s" }}
                onFocus={e => e.target.style.borderColor = "rgba(201,168,76,0.4)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.09)"}
              />
            </div>
          )}
          {[
            { label: "Email", type: "email", val: email, set: setEmail, ph: "you@example.com" },
            { label: "Password", type: "password", val: password, set: setPassword, ph: "••••••••" },
          ].map(f => (
            <div key={f.label}>
              <label style={{ color: "var(--muted)", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>{f.label}</label>
              <input type={f.type} value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.ph} style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 12, padding: "12px 16px", color: "var(--text)", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif", transition: "border-color 0.2s" }}
                onFocus={e => e.target.style.borderColor = "rgba(201,168,76,0.4)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.09)"}
              />
            </div>
          ))}
        </div>
        <button onClick={handleSubmit} disabled={loading} className="btn-luxury" style={{
          width: "100%", marginTop: 20,
          background: loading ? "rgba(201,168,76,0.3)" : "linear-gradient(135deg, var(--gold), #b8860b)",
          border: "none", color: "#000", borderRadius: 12, padding: "14px",
          cursor: loading ? "not-allowed" : "pointer", fontSize: 15, fontWeight: 800,
          fontFamily: "'DM Sans', sans-serif",
          boxShadow: loading ? "none" : "0 8px 30px var(--gold-glow)",
        }}>
          {loading ? "Please wait…" : isSignup ? "Create Account" : "Sign In"}
        </button>
        <p style={{ textAlign: "center", marginTop: 18, color: "var(--muted)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>
          {isSignup ? "Already have an account?" : "New to APEX?"}{" "}
          <button onClick={() => setIsSignup(!isSignup)} style={{
            background: "none", border: "none", color: "var(--gold2)", cursor: "pointer",
            fontWeight: 700, fontSize: 13, fontFamily: "'DM Sans', sans-serif", textDecoration: "underline",
          }}>{isSignup ? "Sign In" : "Join Free"}</button>
        </p>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardPage({ user, courses, setCourses, setPage }) {
  const enrolled = courses.filter(c => c.enrolled);
  const completed = enrolled.filter(c => c.progress >= 100);

  const handleProgress = (id, delta) => {
    setCourses(p => p.map(c => c.id === id ? { ...c, progress: Math.min(100, (c.progress || 0) + delta) } : c));
  };

  return (
    <div style={{ paddingTop: "var(--nav-h)", minHeight: "100vh" }}>
      <div style={{
        background: "linear-gradient(135deg, rgba(201,168,76,0.06), rgba(139,92,246,0.04))",
        borderBottom: "1px solid rgba(201,168,76,0.1)",
        padding: "2.5rem clamp(12px, 2vw, 28px)",
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: "2rem" }}>
            <div style={{
              width: 56, height: 56, borderRadius: "50%",
              background: "linear-gradient(135deg, var(--gold), var(--purple))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, fontWeight: 900, color: "#fff",
              fontFamily: "'Playfair Display', serif",
              boxShadow: "0 0 25px var(--gold-glow)",
            }}>{user.name[0]}</div>
            <div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.7rem", fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>
                Welcome back, {user.name.split(" ")[0]} <span style={{ animation: "wave 1.5s ease-in-out 0.5s both", display: "inline-block" }}>🎉</span>
              </h1>
              <p style={{ color: "var(--muted)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>{user.email}</p>
            </div>
          </div>
          <div className="dashboard-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {[
              { label: "Enrolled", value: enrolled.length, icon: "📚", color: "var(--gold)" },
              { label: "Completed", value: completed.length, icon: "🏆", color: "var(--emerald)" },
              { label: "In Progress", value: enrolled.length - completed.length, icon: "⚡", color: "var(--purple2)" },
              { label: "Hours Learned", value: enrolled.reduce((a, c) => a + Math.round(parseFloat(c.duration) * c.progress / 100), 0) + "h", icon: "⏱", color: "var(--teal)" },
            ].map(s => (
              <div key={s.label} style={{
                background: "rgba(255,255,255,0.03)", border: `1px solid ${s.color}20`,
                borderRadius: 16, padding: "1.4rem", position: "relative", overflow: "hidden",
              }}>
                <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "40%", background: `radial-gradient(circle at right, ${s.color}10, transparent)` }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${s.color}, transparent)` }} />
                <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: "1.9rem", color: s.color, marginBottom: 2 }}>{s.value}</div>
                <div style={{ color: "var(--muted)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "2.5rem clamp(12px, 2vw, 28px)" }}>
        {enrolled.length === 0 ? (
          <div style={{ textAlign: "center", padding: "5rem 0" }}>
            <div style={{ fontSize: 64, marginBottom: 20, opacity: 0.3 }}>🎓</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)", fontWeight: 700, marginBottom: 12 }}>No Courses Yet</h2>
            <p style={{ color: "var(--muted)", marginBottom: 24, fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>Begin your journey with any of our courses.</p>
            <button onClick={() => setPage("courses")} className="btn-luxury" style={{
              background: "linear-gradient(135deg, var(--gold), #b8860b)",
              border: "none", color: "#000", borderRadius: 12, padding: "13px 30px",
              fontSize: 14, fontWeight: 800, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 8px 30px var(--gold-glow)",
            }}>Browse Courses →</button>
          </div>
        ) : (
          <>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem", color: "var(--text)", marginBottom: "1.5rem" }}>My Courses</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {enrolled.map(course => (
                <div key={course.id} style={{
                  background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 16, padding: "1.4rem",
                  display: "grid", gridTemplateColumns: "85px 1fr auto", gap: 16, alignItems: "center",
                  transition: "all 0.3s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.025)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
                >
                  <div style={{ height: 60, borderRadius: 10, overflow: "hidden" }}>
                    <img src={course.image} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
                  </div>
                  <div>
                    <h3 style={{ color: "var(--text)", fontWeight: 600, fontSize: 14, margin: "0 0 3px", fontFamily: "'DM Sans', sans-serif" }}>{course.title}</h3>
                    <p style={{ color: "var(--muted)", fontSize: 11, margin: "0 0 9px", fontFamily: "'DM Sans', sans-serif" }}>{course.instructor}</p>
                    <ProgressBar value={course.progress} color={course.accent} />
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                      <span style={{ color: "var(--muted)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>{course.progress}% complete</span>
                      {course.progress >= 100 && <span style={{ color: "var(--emerald)", fontSize: 11, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>✓ Completed!</span>}
                    </div>
                  </div>
                  <button onClick={() => handleProgress(course.id, 10)} disabled={course.progress >= 100} style={{
                    background: course.progress >= 100 ? "rgba(255,255,255,0.03)" : `${course.accent}15`,
                    border: `1px solid ${course.progress >= 100 ? "rgba(255,255,255,0.05)" : course.accent + "40"}`,
                    color: course.progress >= 100 ? "var(--muted)" : course.accent,
                    borderRadius: 10, padding: "8px 14px", fontSize: 12, fontWeight: 700,
                    cursor: course.progress >= 100 ? "not-allowed" : "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "all 0.2s",
                  }}>▶ Continue</button>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24, textAlign: "center" }}>
              <button onClick={() => setPage("courses")} style={{
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                color: "var(--muted)", borderRadius: 10, padding: "9px 22px",
                fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.color = "var(--gold2)"; e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
              >+ Explore More Courses</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState(COURSES);
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSetPage = useCallback((p) => {
    if (p === "dashboard" && !user) { setPage("login"); return; }
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [user]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "'DM Sans', sans-serif", color: "var(--text)", position: "relative" }}>
      <style>{GLOBAL_CSS}</style>
      <AnimatedBackground />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar
          page={page} setPage={handleSetPage} user={user}
          cartCount={cart.length} setCartOpen={setCartOpen}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        />
        {page === "home" && <HomePage setPage={handleSetPage} courses={courses} setCourses={setCourses} cart={cart} setCart={setCart} />}
        {page === "about" && <AboutPage setPage={handleSetPage} />}
        {page === "courses" && <CoursesPage courses={courses} setCourses={setCourses} setPage={handleSetPage} searchQuery={searchQuery} setSearchQuery={setSearchQuery} cart={cart} setCart={setCart} />}
        {page === "login" && <LoginPage onLogin={setUser} setPage={handleSetPage} />}
        {page === "dashboard" && user && <DashboardPage user={user} courses={courses} setCourses={setCourses} setPage={handleSetPage} />}
      </div>
      <CartDrawer cart={cart} setCart={setCart} isOpen={cartOpen} setIsOpen={setCartOpen} setPage={handleSetPage} setShowConfirmation={setShowConfirmation} />
      {showConfirmation && <PurchaseConfirmation cart={cart} setCourses={setCourses} setCart={setCart} setVisible={setShowConfirmation} />}
    </div>
  );
}