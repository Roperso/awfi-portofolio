export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  year: string;
  status: string;
  featured: boolean;
  image: string;
  externalUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  caseStudy?: string;
  gallery?: string[];
  overview?: string;
  role?: string;
  features?: string[];
  challenges?: string[];
  solutions?: string[];
  results?: string;
  process?: string;
}

export const projects: Project[] = [
  {
    slug: 'game-rpg-3d',
    title: '3D Turn-Based Elemental RPG - Adaptive Enemy AI (In Development)',
    category: 'Unity / Game Development',
    description:
      'A 3D turn-based tactical RPG built in Unity as my undergraduate thesis project, focusing on elemental combat mechanics and adaptive enemy behavior using Utility AI compared against Finite State Machines (FSM). Currently in active development, with ongoing playtesting and combat balancing across simulated scenarios.',
    technologies: ['Unity', 'C#', 'Blender', 'Shader Graph'],
    year: '2026',
    status: 'In Development',
    featured: true,
    image: '/images/rpg-thesis-preview.png',
    role: 'Lead Game Programmer & Technical Designer',
    overview:
      'An undergraduate thesis project developing an immersive 3D turn-based tactical RPG in Unity. The project focuses on elemental combat mechanics and adaptive enemy behavior, comparing Utility AI against Finite State Machines (FSM) across repeated simulated combat scenarios.',
    features: [
      'Turn-based tactical combat loop with initiative queue ordering',
      'Dynamic elemental affinity system affecting damage multipliers and combat decisions',
      'Adaptive enemy behavior using Utility AI with configurable utility curves',
      'Finite State Machine implementation for comparative AI behavior analysis',
      'Skill cooldowns, mana resource management, and multi-target ability casting',
      'Stat-scaling equipment and character passive build mechanics',
      'Custom combat presentation and VFX feedback for abilities',
      'Simulation-based playtesting for combat balance and AI performance comparison',
    ],
    challenges: [
      'Managing turn synchronization and state transitions across multiple entities simultaneously',
      'Balancing skill multipliers and damage formulas for strategic gameplay variety',
    ],
    solutions: [
      'Architected an event-driven Finite State Machine (FSM) decoupled from MonoBehaviours',
      'Created a modular scriptable-object data pipeline for rapid skill and enemy balancing',
    ],
    results:
      'Smooth 60 FPS combat performance with responsive tactical UI and engaging combat flow tested across multiple encounter scenarios.',
  },
  {
    slug: 'game-rating-prediction',
    title: 'Game Rating Prediction',
    category: 'Data Science',
    description:
      'A machine learning web application for predicting video game critic scores based on game characteristics. The project uses data preprocessing and a Random Forest Regressor model, with Streamlit as the web application interface.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest Regressor', 'Streamlit'],
    year: '2025',
    status: 'Completed',
    featured: false,
    image: '/images/game-rating-prediction.jpg',
    githubUrl: 'https://github.com/Roperso/uas-datascience-game-rating',
    demoUrl: 'https://game-rating-prediction.streamlit.app/',
    role: 'Data Scientist & Machine Learning Engineer',
    overview:
      'A machine learning web application for predicting video game critic scores based on game characteristics. The project uses data preprocessing and a Random Forest Regressor model, with Streamlit as the web application interface.',
    features: [
      'Video game dataset analysis',
      'Data preprocessing',
      'Feature handling for categorical data',
      'Random Forest regression',
      'Critic Score prediction',
      'Interactive Streamlit interface',
      'Deployed live using Streamlit Community Cloud',
    ],
    challenges: [
      'Handling missing values, high-cardinality categorical features, and non-linear target score distributions',
      'Optimizing model hyper-parameters to avoid overfitting while maintaining fast inference speed on Streamlit',
    ],
    solutions: [
      'Engineered clean data preprocessing pipelines using Pandas, NumPy, One-Hot Encoding, and Standard Scaling',
      'Trained and evaluated a Random Forest Regressor model with Scikit-learn, yielding high predictive performance',
    ],
    results:
      'Successfully deployed live on Streamlit Community Cloud, providing fast and interactive video game critic score predictions based on user-selected game metadata.',
  },
  {
    slug: 'cat-breed-detection',
    title: 'CatLens AI — Cat Breed Detection',
    category: 'Computer Vision / YOLOv8 / Web AI',
    description:
      'An interactive web application for real-time cat breed detection and classification powered by YOLOv8 & ONNX Runtime Web directly in the browser.',
    technologies: ['YOLOv8', 'ONNX Runtime Web', 'React', 'TypeScript', 'Tailwind CSS', 'Python', 'Roboflow'],
    year: '2025',
    status: 'Completed',
    featured: true,
    image: '/images/cat-detection.jpg',
    demoUrl: 'https://cat-detection-steel.vercel.app/',
    role: 'Computer Vision & Machine Learning Developer',
    overview:
      'CatLens AI is an end-to-end computer vision web application for real-time classification and localization of domestic cat breeds directly in the browser using YOLOv8 models exported to ONNX format.',
    features: [
      'Real-time cat breed detection and bounding box visualization powered by YOLOv8 & ONNX Web',
      'Client-side browser inference for privacy and zero server latency',
      'Interactive controls for adjusting confidence threshold and IOU overlap parameters',
      'Supports both live camera stream and image drag-and-drop uploads',
      'Detailed breed profiles, characteristics, and real-time prediction metrics',
      'Deployed live on Vercel',
    ],
    challenges: [
      'Exporting PyTorch YOLOv8 weights into lightweight ONNX format compatible with web assembly runtime',
      'Optimizing canvas rendering to draw bounding boxes and confidence tags at high FPS without frame drops',
    ],
    solutions: [
      'Applied model quantization and NMS (Non-Maximum Suppression) post-processing in web-friendly TypeScript logic',
      'Utilized WebGL acceleration via ONNX Runtime Web for fast GPU-assisted browser execution',
    ],
    results:
      'Achieved real-time browser inference at over 30 FPS with high accuracy for multi-breed cat identification.',
  },
  {
    slug: 'comic-reading-web-app',
    title: 'COMIC VERSE — Comic Reading Web UI/UX',
    category: 'UI/UX / Web Design',
    description:
      'A vibrant digital comic and manga reading platform UI/UX designed in Figma, featuring a bold visual identity, intuitive browsing, and an interactive desktop prototype.',
    technologies: ['Figma', 'UI/UX Design', 'Brand Identity', 'Design Systems', 'Prototyping'],
    year: '2025',
    status: 'Completed',
    featured: true,
    image: '/images/comic-verse-landing.jpg',
    demoUrl: 'https://www.figma.com/proto/E9OD6M1f7seI3dWfcSfWzG/Web-Comic---Awfi-Muhammad?node-id=1-2&t=ibjZEbhT4pqMiBZ6-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2',
    gallery: [
      '/images/comic-verse-landing.jpg',
      '/images/comic-verse-home.jpg',
      '/images/comic-verse-manga.jpg',
      '/images/comic-verse-brand.png',
    ],
    role: 'UI/UX Designer & Product Prototyper',
    overview:
      'COMIC VERSE is a desktop-first digital comic and manga reading web application concept designed in Figma. Combining a high-energy pop-art color palette (#E1002F crimson red, #E0D400 bright yellow, and #00A3E0 cyan blue) with clean layout hierarchy, the design delivers an engaging discovery, browsing, and reading experience for comic enthusiasts.',
    features: [
      'Bold landing page hero showcasing featured artwork, clear value proposition, and primary call-to-action',
      'Structured navigation bar with Home, About Us, Manga catalog, Contact, search bar, and user profile access',
      'Dedicated Home and Manga catalog pages for discovering trending titles across action, adventure, and romance genres',
      'Cohesive visual identity system including custom COMIC VERSE logo and vibrant tri-color palette tokens',
      'Interactive Figma prototype demonstrating end-to-end user flows from landing page to comic browsing',
    ],
    challenges: [
      'Balancing an energetic, colorful comic-book aesthetic with strong readability and clear visual hierarchy',
      'Organizing large volumes of manga and comic covers without overwhelming the user during discovery',
    ],
    solutions: [
      'Paired bold accent colors (#E1002F, #E0D400, #00A3E0) with generous white space and subtle grayscale manga panel backdrops',
      'Designed consistent grid cards, intuitive top-level navigation, and focused search filtering for effortless browsing',
    ],
    results:
      'Delivered a complete high-fidelity UI/UX design and interactive Figma prototype ready for frontend implementation and usability testing.',
  },
  {
    slug: 'graphic-design-projects',
    title: 'Graphic Design Projects',
    category: 'Graphic Design / Creative Design',
    description:
      'A collection of freelance graphic design work created for various digital and visual communication needs.',
    technologies: ['Adobe Photoshop', 'Figma', 'Adobe Illustrator', 'Canva'],
    year: '2020–2023',
    status: 'Ongoing',
    featured: false,
    image: '/images/graphic-design.jpg',
    demoUrl: 'https://drive.google.com/drive/folders/15qpX8NCpyiuaARntXpbpXWHLjMJ9Z_Uy?usp=drive_link',
    role: 'Freelance Graphic Designer & Visual Artist',
    overview:
      'Curated portfolio of commercial graphic design deliverables including modern digital posters, YouTube high-CTR thumbnail packages, brand identity guidelines, and promotional marketing collateral.',
    features: [
      'High-impact editorial typography with dark aesthetic and futuristic color palettes',
      'Custom visual composition, photo manipulation, and digital lighting effects',
      'Conversion-optimized social media and video thumbnail assets tailored for creators',
      'Vector brand logo suites, typography guidelines, and complete branding collateral',
    ],
    results:
      'Delivered 50+ commercial design projects with consistent client satisfaction and high social media engagement.',
  },
  {
    slug: 'kdmp-web',
    title: 'KDMP — Koperasi Desa Merah Putih Information System',
    category: 'Fullstack Web Development / Next.js',
    description:
      'A fullstack cooperative management information system built with Next.js for Koperasi Desa Merah Putih, featuring multi-role authentication, savings & loans, POS, warehouse inventory, and financial reporting.',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Recharts', 'Axios', 'Framer Motion', 'REST API'],
    year: '2026',
    status: 'Completed',
    featured: true,
    image: '/images/kdmp-web.jpg',
    demoUrl: 'https://kdmp-web-rho.vercel.app/',
    role: 'Fullstack Web Developer',
    overview:
      'KDMP (Koperasi Desa Merah Putih) is a unified fullstack Next.js web application combining frontend UI and internal API route handlers, deployed seamlessly on Vercel. It digitizes village cooperative operations including member management, savings and loans, branch POS transactions, warehouse inventory, and automated financial reports.',
    features: [
      'Multi-role authentication & access control (Admin, Branch Manager, Warehouse Admin, Cashier, Member)',
      'Interactive monitoring dashboard with member, savings, loan summaries, and POS transaction charts',
      'Savings & loans module (principal, mandatory, voluntary savings, loan applications, approvals, and installments)',
      'Branch-level POS / cashier system with automatic stock deduction and warehouse restocking',
      'Financial reporting including Profit & Loss, Balance Sheet, General Journal, Ledger, and SHU calculation',
      'Self-service Member Portal for tracking savings, loan history, and submitting new loan applications',
    ],
    challenges: [
      'Consolidating separate frontend and backend cooperative workflows into a single Vercel-ready Next.js deployment',
      'Managing stateless session security and role-based permissions across five distinct cooperative user roles',
    ],
    solutions: [
      'Built internal Next.js API Route Handlers paired with HMAC-SHA256 stateless tokens for reliable sessions across serverless cold starts',
      'Designed clean, modular dashboards and interactive data visualizations using React, Tailwind CSS, and Recharts',
    ],
    results:
      'Successfully deployed live on Vercel with end-to-end demo accounts covering all cooperative roles and workflows.',
  },
];
