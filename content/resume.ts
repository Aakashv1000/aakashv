// Single source of truth for all site content.
// Edit this file to update the site — components read from here.

export const profile = {
  name: "Aakash Vashishtha",
  role: "Software Engineer",
  company: "American Airlines",
  location: "Tempe, Arizona",
  email: "avashis9@asu.edu",
  phone: "(602) 574-5228",
  tagline:
    "I build production systems end to end, from Angular and React frontends to Java/Spring microservices, event-driven pipelines, and the cloud underneath.",
  rotatingRoles: [
    "backend & microservices",
    "full-stack product work",
    "cloud & infrastructure",
    "applied AI / LLMs",
  ],
  socials: {
    linkedin: "https://www.linkedin.com/in/aakashvash/",
    github: "https://github.com/Aakashv1000?tab=repositories",
  },
  about: [
    "I'm a Software Engineer with 5+ years of shipping production software. Right now I'm at **American Airlines**, building the passenger booking experience and hardening the microservices behind it.",
    "Before that I was at **AdviNOW Medical**. There I re-architected a 27K-rule clinical triage engine, built LLM-powered clinical pipelines, and productionized event-driven EMR integrations. Earlier I built Java/Spring Boot microservices at **Deloitte**, moved infrastructure to Terraform at **Wabtec**, and contributed to NeurIPS-accepted ML research at ASU's Interactive Robotics Lab.",
    "I have an MS in Software Engineering from Arizona State University (3.8 GPA).",
  ],
  stats: [
    { value: "5+", label: "years shipping production software" },
    { value: "27K+", label: "triage rules re-architected" },
    { value: "3.8", label: "MS Software Engineering GPA" },
  ],
};

export type ExperienceGroup = { title?: string; bullets: string[] };

export type Experience = {
  role: string;
  company: string;
  meta?: string;
  location?: string;
  start: string;
  end: string;
  current?: boolean;
  stack: string[];
  groups: ExperienceGroup[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "American Airlines",
    meta: "via Brooksource",
    location: "Tempe, AZ",
    start: "Sep 2026",
    end: "Present",
    current: true,
    stack: ["Java (Spring)", "Kotlin", "Angular", "Docker", "IBM Cloud", "Azure Data Explorer", "Grafana", "Vault", "Apigee"],
    groups: [
      {
        bullets: [
          "Shipped Angular passenger-UI routing that sends eligible customers to the new Offers (seats/upsell) storefront after booking, which opened a new ancillary revenue path.",
          "Fixed hardcoded-credential security findings across the booking microservices by moving secrets into Vault and giving each service its own Apigee identity.",
        ],
      },
    ],
  },
  {
    role: "Software Engineer",
    company: "AdviNOW Medical",
    meta: "Full-time · returned after 2025 internship",
    location: "Scottsdale, AZ",
    start: "May 2026",
    end: "Sep 2026",
    stack: ["Java (Spring)", "Elasticsearch", "LLMs", "Django", "Celery", "RabbitMQ", "Neo4j", "MongoDB", "Next.js", "TypeScript", "Cypress", "Jenkins", "ArgoCD", "Datadog"],
    groups: [
      {
        bullets: [
          "Re-architected how the clinical triage engine evaluates symptom dependencies. The old flat, single-level check became a cycle-safe recursive traversal over ~27,000 production rules and 44+ dependency cycles. That removed a whole class of questions patients could never reach.",
          "Built a Java LLM + Elasticsearch pipeline that maps 700+ free-text clinical findings to SNOMED-coded knowledge-base entries for a pediatric launch. Also fixed a cross-service pre-fill bug that had been hiding patient-reported symptoms from clinicians.",
          "Productionized an event-driven EMR vitals ingestion pipeline (Celery + RabbitMQ) that triggers patient workflows automatically, expanding form coverage across multiple clinic integrations.",
          "Built a Page Object Model Cypress E2E suite covering the full patient-intake and provider-charting flows across multiple tenants. It uses Faker-generated data, and Jenkins CI runs it to gate releases.",
          "Configured and validated the clinical fast-track and health-history intake workflows for DeNovo Pain Management's launch on the multi-tenant triage platform, and checked that the rules engine behaved correctly in production for each client-specific symptom flow.",
          "Refactored the monorepo by pulling the shared ServerAction and ServerFormAction classes into an @advinow/server-actions package. This removed duplicate code and standardized authentication exports across the Doctor and Conductor apps.",
        ],
      },
    ],
  },
  {
    role: "Machine Learning Research Assistant",
    company: "Interactive Robotics Lab",
    meta: "Arizona State University",
    location: "Tempe, AZ",
    start: "Sep 2025",
    end: "Feb 2026",
    stack: ["Python", "PyTorch", "HuggingFace", "Gymnasium", "SLURM", "A100 GPUs"],
    groups: [
      {
        bullets: [
          "Implemented the ProPS framework with GPT-OSS 20B on ASU's Sol supercomputer, running LLM inference for policy optimization on 80GB A100 GPUs.",
          "Orchestrated 200+ LLM calls across 4,000 RL episodes using SLURM job scheduling, and ran long experiments in tmux with accelerate launch handling GPU allocation.",
          "Evaluated on 15 continuous and discrete control tasks (MuJoCo, Atari, Classic Control), comparing linear policies optimized through LLM reasoning against neural-network baselines.",
          "Wrote Jinja2 prompt templates and a regex-based parsing pipeline that reliably pulls policy parameters out of LLM responses, so policy optimization ran automatically on all 15 tasks.",
          "Wrote the implementation and technical documentation that make the ProPS framework reproducible. This contributed to NeurIPS-accepted research in which ProPS beats PPO/TRPO on most tasks.",
        ],
      },
    ],
  },
  {
    role: "Software Development Intern",
    company: "AdviNOW Medical",
    location: "Scottsdale, AZ",
    start: "May 2025",
    end: "Aug 2025",
    stack: ["Flutter (iOS)", "Django", "Celery", "RabbitMQ", "Neo4j", "Next.js", "TypeScript", "REST APIs", "MethodChannel"],
    groups: [
      {
        bullets: [
          "Built production symptom APIs behind real-time doctor–patient workflows, plus an automated end-to-end ingestion pipeline for Athena EMR health-history forms using an event-driven architecture (Celery + RabbitMQ).",
          "Built a data-transformation system that maps Athena form definitions to internal symptom templates using Neo4j DataKeys. It includes a full audit trail, versioning, and an admin UI for review and approval.",
          "Developed dynamic form rendering in the Flutter patient app, which generates UI at runtime from JSON configurations so clinic-specific flows ship without code deployments.",
          "Made the patient-intake flow 2× faster through REST API integrations, form validation, and iOS-specific features built over MethodChannel.",
        ],
      },
    ],
  },
  {
    role: "Software Development Analyst",
    company: "Collaboratory at ASU",
    location: "Tempe, AZ",
    start: "Mar 2024",
    end: "May 2025",
    stack: ["AWS (AppSync, ECS)", "Go", "React", "Docker", "Python (LangChain)", "RabbitMQ", "PostgreSQL", "Jira"],
    groups: [
      {
        bullets: [
          "Migrated the legacy frontend to React and implemented ADA compliance standards, making the platform accessibility-conformant for ASU's users.",
          "Developed ProxyAI on the GPT-4 API. It automated 60% of data-entry tasks and increased user engagement by 15%.",
          "Built APIs and front-end features for SSO data management, improving admin workflow efficiency by 40%.",
          "Built a GUI testing suite for the activities section that catches component-flow regressions and cuts manual QA before releases.",
          "Implemented AWS AppSync monitoring, reducing subscription incidents by 50% and optimizing API usage.",
          "Built email-log APIs that give admins direct visibility into customer-reported bugs, replacing manual log searches with structured, queryable records.",
        ],
      },
    ],
  },
  {
    role: "Software Developer II",
    company: "HashedIn by Deloitte",
    meta: "Contractor at Thomson Reuters",
    location: "Bangalore, India",
    start: "Jan 2022",
    end: "Jul 2023",
    stack: ["Java (Spring Boot, Spring Cloud)", "Eureka", "Feign", "Resilience4j", "Spring Security / JWT", "JUnit / Mockito", "AWS (Step Functions, Glue, Lambda, Athena)", "PySpark", "PostgreSQL", "RabbitMQ", "GCP"],
    groups: [
      {
        title: "E-commerce platform",
        bullets: [
          "Architected the cart and orders microservices in Java/Spring Boot, with Eureka service discovery, Config Server for centralized config, and Spring Cloud Gateway routing. Inter-service calls use Feign clients with Resilience4j retries and circuit breakers.",
          "Secured endpoints with Spring Security + JWT, documented the APIs with Swagger/OpenAPI, and reached ~85% unit-test coverage with JUnit/Mockito (Maven). Deployed the services and databases on GCP with auto-scaling for production e-commerce traffic.",
        ],
      },
      {
        title: "Ingest & publishing for Organization Authority",
        bullets: [
          "Tuned Step Functions concurrency for the ingest Glue jobs, cutting pipeline execution time and unblocking downstream publishing workflows.",
          "Built a data validation and preprocessing layer that standardizes ingested records, keeping malformed data out of customer-facing APIs.",
          "Built Glue jobs that generate NAICS, country, SIC, and partition reports, deliver them to S3-backed customer-facing APIs, and send an SNS notification when they finish.",
          "Raised test coverage from 7% to 80% across the GCS publishing repository and found the critical bugs behind failing publishing Glue jobs.",
          "Led the rollout of Spark executor logs for all Glue jobs, fixing a long-standing issue; the logging was adopted across the Org Authority team's repositories.",
          "Built organization ID mappings in PostgreSQL via PySpark and moved the logic into a shared library, which the Org Authority repositories adopted to remove duplicate mapping code.",
          "Led a 4-person team integrating Dragos on an AWS Outpost server with Greengrass, building an end-to-end data pipeline for QuickSight reports that served as a POC for clients like Shell and Koch.",
        ],
      },
    ],
  },
  {
    role: "Platform Engineer",
    company: "Wabtec Corporation",
    location: "Bangalore, India",
    start: "Jan 2021",
    end: "Jan 2022",
    stack: ["Terraform", "Chef", "AWS (EC2, EventBridge, EMR, Athena, Glue, Lambda)", "Python (Boto3, PySpark)", "HiveQL", "Kafka", "Jenkins"],
    groups: [
      {
        title: "Infrastructure as Code migration",
        bullets: [
          "Migrated infrastructure to IaC with Terraform & Chef, so Redshift, EMR, and Kubernetes clusters could be spun up on demand.",
          "Configured Chef-bootstrapped servers with AWS auto-scaling and load balancing (ALB/ELB), so applications handle variable traffic without manual intervention.",
        ],
      },
      {
        title: "Next-gen data lake (POC, adopted org-wide)",
        bullets: [
          "Ran Glue crawlers and EMR jobs (PySpark and HiveQL) to benchmark efficiency on 125 GB of data, and documented best practices.",
          "Ran Glue jobs and Athena queries on crawler-generated schemas, setting the patterns for the new setup.",
          "Improved availability by failing over to backup clusters automatically when EMR targets go unhealthy (Lambda, Network LB, Boto3).",
          "Built a serverless email notification service (Lambda, EventBridge, SNS) that alerts teams when EMR clusters terminate and backup clusters take over.",
        ],
      },
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Riders Easyrath",
    location: "Gurgaon, India",
    start: "Jun 2020",
    end: "Jul 2020",
    stack: ["ElectronJS", "Bootstrap", "SQL / WebSQL"],
    groups: [
      {
        bullets: [
          "Built the front end and a Windows executable (ElectronJS) for a point-of-sale website.",
          "Implemented client-side state with offline storage (WebSQL, JavaScript) that syncs to the database automatically once users are back online.",
        ],
      },
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "R Systems International",
    location: "Noida, India",
    start: "May 2019",
    end: "Jul 2019",
    stack: ["Python (Django)", "MySQL", "JavaScript", "Bootstrap"],
    groups: [
      {
        bullets: [
          "Built Report Manager, a web app that automates ticket-approval records, replacing manual Excel sheets and generating Excel/PDF/ZIP files on demand.",
          "Built Bitlocker, an inventory app that tracks company assets assigned to employees.",
        ],
      },
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Cogmac Industries",
    location: "Noida, India",
    start: "May 2018",
    end: "Jul 2018",
    stack: ["Python (BeautifulSoup4)", "VueJS", "HTML/CSS"],
    groups: [
      {
        bullets: [
          "Built web scraping tools for data extraction and management.",
          "Developed login/signup pages and automated file downloads.",
          "Implemented Java heap management tools to optimize performance.",
        ],
      },
    ],
  },
];

export type Project = {
  name: string;
  kind: string;
  date: string;
  description: string;
  bullets?: string[];
  tags: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Inbox-Concierge",
    kind: "AI email triage · Full-stack",
    date: "Mar 2026",
    featured: true,
    description:
      "An AI email triage assistant with Google OAuth, a React frontend, and a FastAPI backend. It fetches your last 200 Gmail threads and sorts them into buckets (Important, Can Wait, Auto-archive, Newsletter) with a batched LLM pipeline. It also writes natural-language inbox summaries, flags urgency per email, explains each decision, and lets you add custom buckets that re-sort the full thread list. Deployed on Vercel and Render with CI/CD through GitHub.",
    tags: ["React", "FastAPI", "LLMs", "OAuth", "Vercel"],
  },
  {
    name: "Octavia Video Translator",
    kind: "AI video dubbing",
    date: "Oct – Nov 2025",
    featured: true,
    description:
      "A full-stack AI dubbing pipeline: faster-whisper (int8) for speech-to-text, transformer-based translation with runtime condensation, and Edge-TTS for synthesis, with LLaMA.cpp choosing chunk sizes on the fly. It runs about 2× real-time thanks to multi-threaded parallelism, keeps lip-sync drift under 200ms, ships in Docker with structured logging and resumable checkpoints, and has a reactive Flutter client.",
    tags: ["Python", "Whisper", "LLaMA.cpp", "Docker", "Flutter"],
  },
  {
    name: "SocialSense",
    kind: "Capstone · RAG social agent",
    date: "Feb – Apr 2025",
    featured: true,
    description:
      "A Flask + LangChain system that fetches Reddit/X posts and uses a FAISS-backed RAG pipeline to match them against the user's products. ChatGPT or DeepSeek drafts context-aware replies, which are posted back automatically. React frontend, with MySQL running in Docker.",
    tags: ["Flask", "LangChain", "FAISS", "RAG", "React", "MySQL"],
  },
  {
    name: "Nutritional Impact of Fad Diets",
    kind: "ML & data visualization",
    date: "Sep 2024",
    description:
      "A Ridge Regression model that predicts the calories in a dish, classifies dishes into fad diets, and flags nutritional deficiencies. Visualizations include calories vs. carbs and FDA-recommended vs. actual daily vitamin intake.",
    tags: ["Python", "scikit-learn", "Data Viz"],
  },
  {
    name: "Midnight Maneuver",
    kind: "Unity game",
    date: "Nov 2024",
    description:
      "A taxi simulation game where you race the clock to pick up and drop off passengers. Reckless driving triggers police chases, and the game adds evasion mechanics, health management, and power-ups.",
    tags: ["Unity", "C#"],
  },
  {
    name: "ScrumPlay",
    kind: "Agile simulator · Spring",
    date: "Nov 2023",
    description:
      "A team-based Scrum simulator built with Spring MVC and Java Swing that mimics an Azure DevOps environment. Teams run sprints, scrum calls, and planning meetings, edit user stories as they go, and get burndown charts after each sprint.",
    tags: ["Java", "Spring MVC", "Swing"],
  },
  {
    name: "VirtualDecor",
    kind: "Android · AR commerce",
    date: "May 2020",
    description:
      "A Java Android app for buying showpieces that uses Google ARCore to preview items in your home before you buy, with user profiles stored in Firestore.",
    tags: ["Android", "ARCore", "Firestore"],
  },
  {
    name: "Hindi ↔ English Transformer",
    kind: "Neural machine translation",
    date: "May 2020",
    description:
      'Implemented "Attention Is All You Need" to translate between Hindi and English, trained on the IIT Bombay corpus with fastText embeddings.',
    tags: ["Transformers", "NLP", "Python"],
  },
  {
    name: "Spykey",
    kind: "Computer vision game",
    date: "Oct 2019",
    description:
      "An object-finding game built on template matching (Java OpenCV): spot the target object in a crowded photo as fast as you can. The leaderboard runs on MySQL on AWS EC2.",
    tags: ["Java", "OpenCV", "AWS EC2"],
  },
  {
    name: "Manipal Tourism Information System",
    kind: "C# · Tour management",
    date: "Oct 2019",
    description:
      "A tour management tool for browsing destinations on a map, booking hotels, guides, and packages, and leaving reviews. Built in C# on Oracle SQL.",
    tags: ["C#", "Oracle SQL"],
  },
  {
    name: "Allergy Card",
    kind: "iOS · Healthcare",
    date: "Oct 2019",
    description:
      "An iOS app (Swift + CoreNFC) that lets first responders read a person's allergy details from an NFC card in an emergency. Android users are sent to an AngularJS web page.",
    tags: ["Swift", "CoreNFC", "Firestore"],
  },
  {
    name: "KnowDisaster",
    kind: "Microsoft CodeFunDo",
    date: "Oct 2018",
    description:
      "Led a team of 3 building a web app that predicts floods, notifies users and their emergency contacts, and shows the nearest relief camps. Built with VueJS, MongoDB, HeatmapJS, the Google Maps API, and AccuWeather.",
    tags: ["VueJS", "MongoDB", "Maps API"],
  },
  {
    name: "R.U.G.V.E.D",
    kind: "Autonomous vehicle · IGVC",
    date: "Jun 2018",
    description:
      "Member of the AI subsystem for RUGVED Systems' IGVC autonomous vehicle, working on simulation and lane detection.",
    bullets: [
      "Simulated the IGVC course and the vehicle in ROS/Gazebo using real vehicle measurements, and validated trajectories in RViz.",
      "Wrote lane detection on the camera feed with Python OpenCV.",
    ],
    tags: ["ROS", "Gazebo", "OpenCV"],
  },
  {
    name: "T-Mail",
    kind: "CLI messaging",
    date: "Feb – Mar 2018",
    description:
      "A socket-based CLI app for messaging users over the terminal, authenticated through their Git accounts.",
    tags: ["Sockets", "CLI"],
  },
];

export const education = [
  {
    school: "Arizona State University",
    location: "Tempe, AZ",
    degree: "Master of Science, Software Engineering",
    detail: "GPA 3.8 / 4.0",
    start: "Aug 2023",
    end: "May 2025",
  },
  {
    school: "Manipal Institute of Technology",
    location: "Manipal, India",
    degree: "B.Tech, Computer Science & Communication",
    detail: "CGPA 8.30 / 10",
    start: "Jul 2017",
    end: "Aug 2021",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Kotlin", "Python", "TypeScript", "JavaScript", "Go", "SQL", "C#", "Swift"] },
  { group: "Backend & Microservices", items: ["Spring Boot", "Spring Cloud", "Eureka", "Feign", "Resilience4j", "Spring Security", "Django", "Flask", "FastAPI", "Node.js", "REST APIs", "Apigee", "Vault"] },
  { group: "Frontend & Mobile", items: ["Angular", "React", "Next.js", "Flutter", "Tailwind CSS", "HTML/CSS"] },
  { group: "Cloud & Infrastructure", items: ["AWS", "GCP", "IBM Cloud", "Terraform", "Docker", "Kubernetes", "Chef", "ArgoCD", "Jenkins", "CI/CD"] },
  { group: "AWS", items: ["Lambda", "Step Functions", "Glue", "EMR", "Athena", "AppSync", "ECS", "EC2", "S3", "SNS", "EventBridge", "CloudWatch"] },
  { group: "Data & Messaging", items: ["PostgreSQL", "MySQL", "MongoDB", "Neo4j", "Elasticsearch", "FAISS", "Azure Data Explorer", "RabbitMQ", "Kafka", "Celery", "PySpark", "HiveQL"] },
  { group: "AI / ML", items: ["LLMs", "RAG", "LangChain", "PyTorch", "HuggingFace", "OpenAI API", "SLURM"] },
  { group: "Testing & Observability", items: ["JUnit", "Mockito", "Cypress", "Swagger/OpenAPI", "Datadog", "Grafana"] },
];

export const interests = [
  { icon: "activity", title: "Fitness & sports", text: "Ran college marathons (bronze in a 10K) and played in football and basketball leagues." },
  { icon: "music", title: "Music & performance", text: "I play guitar and have performed at company events for crowds of 100+." },
  { icon: "mic", title: "Events & hosting", text: "Led Proshow for a sold-out college fest in 2019 and have anchored a lot of campus and company events." },
  { icon: "book", title: "Travel & reading", text: "I travel when I can, and read both fiction and non-fiction." },
] as const;

export const achievements = [
  "Received the Excellence Award at HashedIn by Deloitte",
  "Played a key role in Deloitte hiring by conducting interviews",
  "Won a cash prize for anchoring events at Deloitte",
  "Convinced Wabtec's IT team to adopt Terraform for infrastructure automation",
  "Organized a college fest that sold out",
  "Bronze medal in a college 10K marathon",
  "Semi-finals in the college basketball league",
  "Bronze medal in a high school chess tournament",
];
