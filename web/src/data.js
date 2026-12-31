// Project data — mirrors the original portfolio content.
// Each project: [name, category, detail, description, coverImage, liveUrl, about, photos[], type]
// category: 1 = Development, 2 = UI/UX, 3 = Graphic design
// type: 'client' = internship/client work, 'personal' = personal projects
export const groups = ['All', 'Development', 'UI/UX', 'Graphic design']

export const projects = [
  ['PJ Jewellery', 1, 'Bridal storefront',
    'A scroll-driven necklace introduces the collection. I built the React storefront so visitors can shop by occasion, explore a complete bridal look and request a consultation. The project covered the full flow — from browsing individual pieces to assembling a complete bridal set and booking a consultation call.',
    'pj', 'jewellery-ecom-black',
    'A luxury jewellery and bridal boutique storefront built with React 19, Vite, React Router, Framer Motion and GSAP. Two product verticals — Fine/Bridal Jewellery and Boutique Apparel — share an animated splash, a scroll-driven necklace intro, editorial "complete the look" pages, cart and wishlist drawers, and an enquiry-based checkout flow.',
    [{ src: 'projects/pj/1.jpg', cap: 'Hero section with the scroll-driven necklace intro' }, { src: 'projects/pj/2.jpg', cap: 'Shop by occasion — collections laid out as browsable cards' }, { src: 'projects/pj/3.jpg', cap: 'Full bridal look view showing matching pieces together' }], 'client'],

  ['Pawse', 2, 'Digital wellbeing',
    'How do you interrupt a scrolling habit without locking someone out? I interviewed users and compared four wellness apps. Those insights shaped a gentle check-in, a choice of voice or text journaling and a dashboard for tracking moods over time.',
    'pawse', null,
    'A calming wellness app that interrupts mindless scrolling with gentle prompts instead of harshly blocking social apps. Research included competitive analysis (Reflectly, Jour, Daylio, Forest), user interviews, a persona and an empathy map. I designed the information architecture, wireframes, visual style and key screens for journaling, mood tracking, mindful breaks and a personal wellness dashboard.',
    [
      { src: 'projects/pawse/1.webp', cap: 'The problem and the proposed solution' },
      { src: 'projects/pawse/2.webp', cap: 'Comparing four wellness apps' },
      { src: 'projects/pawse/3.webp', cap: 'Writing and filtering journal entries' },
      { src: 'projects/pawse/4.webp', cap: 'Community search and therapist discovery' },
      { src: 'projects/pawse/5.webp', cap: 'Themes, wellness tools and community screens' }
    ], 'personal'],

  ['CineHub', 1, 'Movie discovery',
    'A shared watchlist helps friends decide what to watch. I built a movie discovery platform with personalized recommendations and social viewing features.',
    'cinehub', null,
    'An AI-powered movie discovery and social watching platform built with React, Node.js, Express and Firebase. TMDB powers discovery, Google Gemini recommends films by mood and chats as a movie companion, and Watch Together rooms sync playback with live chat. Viewing-statistics dashboards visualise habits with Recharts.',
    ['Home screen with personalized recommendations', 'AI mood picker with Gemini recommendations', 'Watch Together room with synced playback', 'Viewing statistics dashboard'], 'personal'],

  ['Kaam', 2, 'Gig work',
    'I traced how a booking fee reaches a worker and audited the Urban Company partner experience. My design shows take-home pay after a flat ₹30 fee, lets workers carry their skill badges between jobs and gives senior workers a role in dispute review.',
    'kaam', null,
    'A dignity-first mobile app concept for India\u2019s blue-collar workers, built around a flat ₹30 fee, transparent earnings and worker-owned reputation. I broke down where a worker\u2019s booking money goes, audited the Urban Company partner app for dark patterns, and designed multilingual icon-led onboarding, an earnings dashboard, portable skill badges and a dispute process reviewed by senior workers.',
    [
      { src: 'projects/kaam/1.webp', cap: 'Worker dashboard and nearby jobs' },
      { src: 'projects/kaam/2.webp', cap: 'Four patterns in workers’ experiences' },
      { src: 'projects/kaam/3.webp', cap: 'Onboarding from language selection to earnings' },
      { src: 'projects/kaam/4.webp', cap: 'Booking fees and rating requirements' }
    ], 'personal'],

  ['Quad', 2, 'Campus planning',
    'Quad helps students decide what to do next when classes, deadlines and attendance requirements compete for attention.',
    'quad', 'https://www.behance.net/gallery/260724991/Quad-A-Campus-App-That-Tells-You-What-to-Do-Next',
    'I designed the Today screen around one immediate decision. A student with 54.5% attendance in Operating Systems can see that reaching 75% takes 36 consecutive classes, set reminders and track progress. The desktop view compares subjects, while the mobile flow keeps the next action within reach.',
    [
      { src: 'projects/quad/1.webp', cap: 'Wireframes for recovering attendance in one subject' },
      { src: 'projects/quad/2.webp', cap: 'Today’s priority and class schedule on desktop' },
      { src: 'projects/quad/3.webp', cap: 'Mobile recovery plan and assignments' },
      { src: 'projects/quad/4.webp', cap: 'Attendance by subject and the impact of missing a class' }
    ], 'personal'],

  ['Poster & UI collection', 3, 'Event posters and screens',
    'TechXcelerate and Fit India Ride posters sit alongside mobile designs for travel and digital wellbeing.',
    'extraa', null,
    'A collection of event posters and product screens made across college fests and side projects — TechXcelerate and Fit India Ride posters, plus mobile interfaces for travel and digital wellbeing apps.',
    ['TechXcelerate event poster', 'Fit India Ride campaign poster', 'Travel app screen design', 'Digital wellbeing app screen'], 'personal'],

  ['Inovic Power Solutions', 1, 'Industrial website',
    'Buyers can explore switchgear, upload technical drawings and track a request by email without creating an account.',
    'inovic', 'inovic-website',
    'A B2B industrial switchgear website and guest order portal for an electrical panel manufacturer in Hyderabad. Buyers complete a guided conversational order request — powered by Groq NLU with deterministic validation — upload technical drawings, and track orders via email OTP. The Express backend runs on Cloudflare Workers with Neon PostgreSQL and Hyperdrive, deployed on Vercel.',
    ['Homepage with product catalog entry', 'Conversational order assistant', 'Technical drawing upload form', 'Email OTP order tracking timeline'], 'client'],

  ['Inovic ERP', 1, 'Operations software',
    'An internal system for managing industrial operations at Inovic Power Solutions, built with React, TypeScript, Express and PostgreSQL.',
    'erp', null,
    'A full-stack ERP for Inovic Power Solutions built with React, TypeScript, Vite, Tailwind, Express and PostgreSQL. Thirteen modules cover CRM, products and BOM, inventory, procurement, manufacturing, quality, projects, dispatch, finance and HR — with 6-role RBAC, website order sync, idempotent imports, immutable audit trails and standardised A4 printing.',
    ['Dashboard with workflow progress bars', 'CRM kanban pipeline for leads', 'Manufacturing work orders', 'Finance and accounts overview'], 'client'],

  ['RK Enterprises', 1, 'Professional audio',
    'A website for a Hyderabad supplier of professional audio equipment.',
    'rk', 'rk-enterprises-mu',
    'A website for RK Enterprises, a Hyderabad supplier of professional audio equipment. The site presents the product range clearly and makes it easy for venues and integrators to enquire about bulk orders.',
    ['Homepage with brand and product range', 'Product catalog with categories', 'Enquiry form for bulk orders', 'About and contact pages'], 'client'],

  ['KitchenBots', 1, 'Commercial kitchens',
    'A product website for commercial barbecue grills and kitchen equipment.',
    null, 'kitchen-bots',
    'A product website for KitchenBots — commercial barbecue grills and kitchen equipment. The site is built around the product photography and spec sheets, helping restaurant owners compare models and request demos.',
    ['Homepage featuring the grill lineup', 'Product pages with specs and downloads', 'Comparison view across models', 'Demo request form'], 'client'],

  ['Eunoia', 1, 'Study companion',
    'Students upload course materials and ask questions about their own notes. I paired a Flutter mobile interface with a Python and FastAPI backend.',
    null, null,
    'An AI-powered study companion. The Flutter frontend lets students upload PDFs, ask questions, generate quizzes and flashcards, and track streaks. The Python FastAPI backend grounds answers with RAG — FAISS vector search, OCR for scanned material, Whisper voice input — and inference runs locally via Ollama with Qwen 2.5 7B.',
    ['Flutter app — upload materials screen', 'Chat interface asking questions about notes', 'AI-generated quizzes and flashcards', 'FastAPI backend with RAG pipeline'], 'personal'],

  ['AgentIQ', 1, 'AI creation tools',
    'A conversational brief turns into a React website and an investor pitch deck. Specialized AI agents work on different parts of the same business idea.',
    'agentiq', 'agentiq-psi',
    'An AI multi-agent platform that turns a natural-language business brief into a working React website and an investor pitch deck. LangChain and LangGraph orchestrate research, planning, architecture, code generation, validation and repair agents, with SSE progress tracking, GitHub integration and ZIP/PPTX exports.',
    ['Conversational brief intake', 'Generated React website preview', 'Investor pitch deck output', 'Agent coordination view'], 'personal'],

  ['SignKriti', 1, 'Android mobile app',
    'Our team trained a model on 958 video sequences to recognize 50 Indian Sign Language signs on the device. MediaPipe tracks hand and body movements, and TensorFlow Lite runs the model.',
    'projects/signkriti/home', null,
    'SignKriti lets people switch between signing, speaking and typing in a conversation. Learners can slow down a sign video, try a quiz and practise with the camera. Each profile keeps its own streak and language preference in English, Telugu or Hindi.',
    [
      { src: 'projects/signkriti/home.webp', cap: 'Home · Daily practice and translation shortcuts' },
      { src: 'projects/signkriti/speech.webp', cap: 'Speech to Sign · Replay a sentence as sign clips' },
      { src: 'projects/signkriti/conversation.webp', cap: 'Conversation · Speech and camera input' },
      { src: 'projects/signkriti/lesson.webp', cap: 'Lesson · Adjust the playback speed' },
      { src: 'projects/signkriti/quiz.webp', cap: 'Quiz · Choose the sign for “Bank”' },
      { src: 'projects/signkriti/phrases.webp', cap: 'Phrases · Spoken greetings and emergency SMS' },
      { src: 'projects/signkriti/profile.webp', cap: 'Profile · Language and hearing preferences' }
    ], 'personal'],

  ['ShopHub', 1, 'E-commerce',
    'A React and Firebase storefront with product search, saved items, a persistent cart and simulated checkout.',
    'shophub', null,
    'A responsive e-commerce storefront built with React, Vite and Firebase. Firebase Auth handles sign-in including Google, DummyJSON feeds dynamic product listings, and the Context API manages cart and wishlist state persisted to Firestore. Search, category filters, a shopping-assistant chatbot and a simulated checkout complete the flow.',
    ['Storefront home with product search', 'Product detail pages', 'Persistent cart and saved items', 'Simulated checkout flow'], 'personal'],

  ['Dr C Dental Clinic', 3, 'Dental care posters',
    'Two posters for Dr C Dental Clinic in Kompally, Hyderabad. In the first, a child draws a crack through a tooth. In the second, an hourglass beside a fractured tooth shows why time matters in a dental emergency.',
    'dr-c', null, null,
    [
      { src: 'dr-c.webp', cap: 'Cracked Tooth Emergency' },
      { src: 'golden-hour.webp', cap: 'Save Your Smile · The Golden Hour' }
    ], 'client'],

  ['Poster', 3, 'Campus events',
    'For the men’s mental health event, I split one silhouette across two shades of blue to contrast the pressure to stay silent with the courage to ask for help.',
    'awareness', null,
    'In my second year at Loyola Academy, I served as Creative Head of the Magic Youth Core Committee. I designed posters for Fit India Ride and Elevate, along with event brochures, certificates and the badge our committee wore.',
    [
      { src: 'awareness.webp', cap: 'Magic Youth · Men’s mental health awareness' },
      { src: 'projects/posters/ride.webp', cap: 'Magic Youth · Fit India Ride' },
      { src: 'projects/posters/elevate.webp', cap: 'Magic Youth · Elevate' },
      { src: 'projects/posters/tech.webp', cap: 'Computer Science & Engineering · TechXcelerate' }
    ], 'personal'],

  ['Signkriti identity', 3, 'Logo design',
    'A signing hand, raised dots and a pulse line form a green and saffron S for Signkriti.',
    'signkriti', null,
    'The identity for Signkriti: a signing hand, raised braille dots and a pulse line combine into a green and saffron S. The mark works at app-icon scale and expands into full brand collateral.',
    ['Logo mark in green and saffron', 'Construction grid and concept', 'App icon and brand collateral'], 'personal'],
]

// Skills shown in the Launchpad grid. icon: file basename in /icons (no extension) or a literal glyph.
export const toolkit = [
  ['React JS', 'react', 'Reusable interface components'],
  ['JavaScript', 'javascript', 'Browser interactions and animations'],
  ['HTML', 'html5', 'Semantic page structure'],
  ['CSS', 'css3', 'Responsive layouts and motion'],
  ['Figma', 'figma', 'UI/UX design and prototyping'],
  ['Canva', 'canva', 'Posters and social graphics'],
  ['Flutter', 'flutter', 'Cross-platform mobile interfaces'],
  ['Dart', 'dart', 'Application logic for Flutter'],
  ['Node JS', 'nodejs', 'Server-side JavaScript'],
  ['Express JS', 'express', 'API routes and middleware'],
  ['LLMs', 'Aa', 'Large language models for AI applications'],
  ['RAG', '⌕', 'Retrieval-augmented generation'],
  ['LangGraph', '⎇', 'Graph-based AI workflows'],
  ['LangChain', '⛓', 'Connecting language models and tools'],
  ['Graphic Design', '✎', 'Visual identities, posters and typography'],
  ['MySQL', 'mysql', 'Relational database design and queries'],
  ['PostgreSQL', 'postgresql', 'Advanced SQL and database management'],
  ['Python', 'python', 'Backend services, scripting and AI tools'],
  ['Git', 'git', 'Version control and collaborative workflows'],
  ['GitHub', 'github', 'Repository hosting, reviews and Actions'],
  ['FastAPI', 'fastapi', 'High-performance Python APIs'],
]

export const isSvgIcon = (icon) => /^[a-z0-9]+$/.test(icon)