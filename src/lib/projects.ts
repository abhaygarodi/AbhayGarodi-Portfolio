export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  longDescription?: string;
  status: "Live" | "Stable" | "Archived";
  tags: string[];
  period?: string;
  links: {
    label: string;
    href: string;
    icon?: string;
  }[];
  metrics?: {
    label: string;
    value: string;
  }[];
  techTags?: string[];
  caseStudy?: {
    hero: string;
    architectureDescription: string;
    architectureFeatures: string[];
    challenges: {
      title: string;
      description: string;
      code?: string;
    }[];
    results: {
      label: string;
      value: string;
    }[];
    color?: string;
  };
}

export const projects: Project[] = [
  {
    slug: "impactsuite-ai",
    title: "ImpactSuite AI Platform",
    subtitle: "Under Development",
    description:
      "A monorepo-based enterprise platform combining Spring Boot services, Python/FastAPI AI capabilities, and Next.js portals for field-force automation, analytics, and enterprise workflows. Worked on authentication, tenant/business logic, API integrations, debugging, and performance optimization.",
    longDescription:
      "Contributed to ImpactSuite AI, a multi-service platform for field-force automation, analytics, and enterprise workflows. Developed UI components and user flows for mobile and enterprise applications using React Native. Built and maintained backend services using Java, Spring Boot, Python, and FastAPI for authentication, business logic, REST APIs, and integrations. Resolved bugs, improved application performance, and optimized workflows to increase reliability, maintainability, and operational efficiency.",
    period: "Mar 2026 – Present",
    status: "Live",
    tags: ["Java", "Spring Boot", "Python", "FastAPI", "React Native", "Next.js"],
    techTags: [
      "Java",
      "Spring Boot",
      "Python",
      "FastAPI",
      "Next.js",
      "REST APIs",
      "PostgreSQL",
      "JWT",
      "Git",
      "Docker",
      "Kubernetes",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi",
        icon: "code",
      },
    ],
    metrics: [
      { label: "Type", value: "Enterprise" },
      { label: "Architecture", value: "Monorepo" },
      { label: "Status", value: "In Development" },
    ],
    caseStudy: {
      hero: "Featured Project",
      architectureDescription:
        "ImpactSuite AI follows a monorepo architecture combining Spring Boot microservices, Python/FastAPI AI services, and Next.js frontend portals. The platform integrates authentication, multi-tenant business logic, and analytics for field-force automation.",
      architectureFeatures: [
        "Spring Boot Services: Backend microservices handling authentication, business logic, and data persistence with JPA/Hibernate.",
        "Python/FastAPI AI: Integrated AI capabilities for analytics and automation using Python and FastAPI.",
        "Next.js Portals: Modern React-based frontend portals for admin, tenant, and analytics user experiences.",
      ],
      challenges: [
        {
          title: "Multi-Tenant Architecture",
          description:
            "Designing a scalable multi-tenant system that isolates data while maintaining performance across tenants.",
          code: `@Configuration
public class TenantConfig {
    @Bean
    public FilterRegistrationBean<TenantFilter> tenantFilter() {
        FilterRegistrationBean<TenantFilter> registration = 
            new FilterRegistrationBean<>();
        registration.setFilter(new TenantFilter());
        registration.addUrlPatterns("/api/*");
        registration.setOrder(1);
        return registration;
    }
}`,
        },
      ],
      results: [
        { label: "Services", value: "Multi-Service" },
        { label: "Auth", value: "JWT + Roles" },
        { label: "Architecture", value: "Monorepo" },
      ],
    },
  },
  {
    slug: "ai-builds-my-website",
    title: "AI Builds My Website",
    subtitle: "AI Website Builder That Never Invents Facts",
    description:
      "A Laravel + MySQL app that turns whatever a business owner has (a name and city, social links, a Google Maps link, PDFs, photos) into a one-page website. Google Gemini researches the business, every fact must quote its source, and the app asks the owner whenever sources disagree instead of guessing.",
    longDescription:
      "Built an AI website builder for small businesses around one rule: never invent facts. The owner shares whatever they have, and the app reads it, searches the web and uses Google Gemini to extract a list of facts. Each fact must name its source and quote it word for word, and plain PHP code checks that the quote and any number really appear in that source before the fact is used. When several businesses share a name, sources disagree on a phone number or opening hours, or a site such as Justdial or Instagram blocks automated reading, the app asks the owner rather than guessing. The site is then generated only from confirmed facts: contact details and prices are copied straight from them, and a claim checker removes any AI-written sentence the facts don't support. The owner can edit sections, regenerate one with an instruction, undo, switch between six themes and publish a frozen snapshot to a public URL. Demonstrated end to end on two real Mumbai restaurants.",
    period: "Dec 2026",
    status: "Stable",
    tags: ["Laravel", "PHP", "MySQL", "Google Gemini"],
    techTags: [
      "PHP 8.4",
      "Laravel 13",
      "MySQL 8",
      "Google Gemini API",
      "JSON Schema Output",
      "Blade",
      "Queues & Background Jobs",
      "DuckDuckGo Search",
      "PDF Parsing",
      "PHPUnit",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi/ai-builds-my-website",
        icon: "code",
      },
      {
        label: "Demo Video",
        href: "https://drive.google.com/file/d/1IN2a73pHxLzIAusaCf4kbuFCC2XU0ChI/view",
        icon: "play_circle",
      },
    ],
    metrics: [
      { label: "Stack", value: "Laravel + MySQL" },
      { label: "AI Model", value: "Gemini" },
      { label: "Tests", value: "36 Passing" },
    ],
    caseStudy: {
      hero: "AI-Powered Project",
      architectureDescription:
        "The app runs as a resumable pipeline: owner input → sources → facts with verbatim evidence → verification in code → owner questions → website → publish. The language model only does the two jobs it is good at, reading messy pages and wording copy, and every point where it could make something up is checked by plain code or by the owner. Research runs on a Laravel database queue while the progress page polls, and every Gemini call is logged with its model, latency and token count.",
      architectureFeatures: [
        "Research Pipeline: Parses PDFs locally, transcribes photos and scanned menus with Gemini, reads links (title, meta tags, schema.org JSON-LD, tel:/mailto: links) and runs a keyless DuckDuckGo search. Blocked sites are detected and reported, and an SSRF guard fetches only public hosts.",
        "Evidence-Backed Facts: One Gemini call with JSON-schema output turns numbered sources into facts. Each fact cites its source and a verbatim quote, and a verifier checks phones, emails, prices, hours and text against that source in code. Rejected facts are kept and shown with the reason.",
        "Site Generator & Editor: Contact details, prices and photos are built from facts with no AI. Gemini writes only the headline, about text and highlights, and a claim checker strips unsupported sentences. Owners edit, regenerate, undo, reorder sections, switch themes and publish a snapshot.",
      ],
      challenges: [
        {
          title: "Never Inventing Facts",
          description:
            "Language models misquote and fill gaps with plausible details. Instead of trusting the model, every extracted fact carries a verbatim quote, and a verifier written in plain PHP checks it against the cited source: phone numbers by their digits, prices by amount and item name, hours by their times, and text by the quote itself. Anything unsupported is rejected and shown to the owner on a “What we know” page with the reason. Live testing also caught a bug in the checker itself (comparison text was cut to 250 characters), which is now covered by a test.",
          code: `// FactVerifier: the "never invent facts" gate.
// Returns null when the cited source really contains the fact,
// or a human-readable rejection reason.
public function verify(string $key, string $value, string $evidence,
                       string $sourceText, ?array $meta = null): ?string
{
    if (trim($sourceText) === '') {
        return 'Source has no text to check against.';
    }

    return match ($key) {
        'phone', 'whatsapp' => $this->verifyPhone($value, $sourceText),
        'email' => str_contains(Str::lower($sourceText), Str::lower(trim($value)))
            ? null : 'Email address not found in the source.',
        'website', 'social_link' => $this->verifyUrl($value, $sourceText),
        'founded_year' => $this->verifyNumbers($value, $sourceText)
            ?? $this->verifyEvidence($value, $evidence, $sourceText),
        'price_item' => $this->verifyPrice($value, (string) ($meta['price'] ?? ''), $sourceText),
        'hours' => $this->verifyHours($evidence, $sourceText),
        default => $this->verifyEvidence($value, $evidence, $sourceText),
    };
}`,
        },
        {
          title: "Several Businesses With the Same Name",
          description:
            "A search for “Gajalee, Mumbai” returns four different outlets. Gemini groups the search results into distinct businesses, but the app picks one automatically only when the owner's own material points to exactly one of them. On top of the model's judgement, code checks whether an owner link or phone number literally appears in a business's results. Otherwise the owner chooses, or says “none of these” and the site is built only from their own material.",
          code: `// EntityResolver: don't rely on the model alone. If an owner link or
// phone number literally appears in a business's results, it matches.
foreach ($businesses as &$business) {
    foreach ($business['result_ids'] as $id) {
        $result = $byId[$id] ?? null;
        if ($result === null) {
            continue;
        }
        $url = $this->normalizer->url((string) $result->url);
        $digits = preg_replace('/\\D+/', '', (string) ($result->meta['snippet'] ?? '').' '.$result->title) ?? '';
        $urlHit = collect($ownerUrls)->contains(fn (string $u) => $u !== ''
            && (str_starts_with($url, $u) || str_starts_with($u, $url)));
        $phoneHit = collect($ownerPhones)->contains(fn (string $p) => strlen($p) >= 8
            && str_contains($digits, $p));
        if ($urlHit || $phoneHit) {
            $business['matches_owner'] = true;
            $business['match_reason'] = $urlHit
                ? 'Same link as one you provided'
                : 'Same phone number as your material';
        }
    }
}`,
        },
        {
          title: "Stopping the AI From Overselling",
          description:
            "Even with only confirmed facts in the prompt, a model likes to write “award-winning” or “serving for 20 years”. A claim checker splits AI-written copy into sentences and drops any that mention a number, email or marketing claim (best, famous, authentic, fresh…) that isn't in the facts, or whose meaningful words are mostly unsupported. Removed sentences are shown to the owner in the editor. A plain, true site beats a lively, false one.",
          code: `// ClaimChecker: second line of defence after the prompt.
private const GUARDED_WORDS = ['best', 'award-winning', 'famous', 'authentic',
    'trusted', 'fresh', 'years', 'generations', /* ... */];

public function clean(string $text, string $factsCorpus, float $minSupport = 0.5): array
{
    $kept = [];
    $removed = [];
    foreach ($this->sentences($text) as $sentence) {
        if ($this->problem($sentence, $factsCorpus, $minSupport) === null) {
            $kept[] = $sentence;
        } else {
            $removed[] = $sentence; // shown to the owner in the editor
        }
    }

    return ['text' => trim(implode(' ', $kept)), 'removed' => $removed];
}`,
        },
        {
          title: "Sources That Disagree or Block Reading",
          description:
            "Values are normalised first (+91 98200 12345 and 098200-12345 are the same number), so only real differences become questions. Each option lists where it came from, with the owner's own material marked as recommended, and phones and emails allow several answers. A separate AI pass catches free-text contradictions, such as “Vegetarian only” on Zomato against “serves both veg and non veg” on another site. Sites that block automated reading, such as Justdial and Instagram, are reported, and the owner can paste the useful parts.",
        },
      ],
      results: [
        { label: "Tests Passing", value: "36" },
        { label: "Edge Cases Handled", value: "10" },
        { label: "Site Themes", value: "6" },
      ],
    },
  },
  {
    slug: "shanmukha-app",
    title: "Shanmukha App & Portal",
    subtitle: "Enterprise & Field-Force Operations",
    description:
      "A mobile application and portal for enterprise and field-force operations. Built role-based user workflows, business modules, and responsive UI components across mobile and web interfaces. Integrated API-driven features for data handling, authentication, reporting, and user interaction.",
    longDescription:
      "Contributed to the development of the Shanmukha mobile application and portal for enterprise and field-force operations. Built and improved role-based user workflows, business modules, and responsive UI components across mobile and web interfaces. Integrated API-driven features for data handling, authentication, reporting, and user interaction in a scalable application environment. Focused on delivering consistent user experience, maintainable code, and reliable functionality across the application ecosystem.",
    period: "May 2026 – Present",
    status: "Live",
    tags: ["React Native", "Next.js", "FastAPI", "Mobile", "Web"],
    techTags: [
      "React Native",
      "Next.js",
      "FastAPI",
      "REST APIs",
      "UI/UX",
      "Mobile Development",
      "Web Development",
      "Authentication",
    ],
    links: [
      {
        label: "Live App",
        href: "https://shanmukha-app.ssgcapps.in/",
        icon: "open_in_new",
      },
    ],
    metrics: [
      { label: "Platform", value: "Mobile + Web" },
      { label: "Type", value: "Enterprise" },
      { label: "Status", value: "In Development" },
    ],
  },
  {
    slug: "micro-donation-platform",
    title: "Micro-Donation Platform",
    subtitle: "School Fees & Medical Bills",
    description:
      "A secure micro-donation platform enabling transparent contributions toward verified school fees and medical bills. Features role-based auth with JWT, RESTful microservices, and a responsive React dashboard for tracking donations and impact.",
    longDescription:
      "Developed a secure micro-donation platform enabling transparent contributions toward verified school fees and medical bills. Implemented role-based authentication and authorization using Spring Security with JWT for donors and administrators. Designed RESTful backend services using Spring Boot and Hibernate/JPA to manage users, campaigns, and transactions. Built a responsive React frontend with routing and dashboard visualizations to track donations and impact.",
    period: "Nov 2025 – Jan 2026",
    status: "Live",
    tags: ["React.js", "Spring Boot", "Microservices", "MySQL"],
    techTags: [
      "React.js",
      "Bootstrap",
      "Axios",
      "React Router",
      "Spring Boot",
      "Spring Security",
      "Hibernate/JPA",
      "Microservices",
      "MySQL",
      "JWT",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi/MicroLift",
        icon: "code",
      },
      {
        label: "Live Demo",
        href: "#",
        icon: "open_in_new",
      },
    ],
    metrics: [
      { label: "Services", value: "4+" },
      { label: "Auth", value: "JWT" },
      { label: "Architecture", value: "Microservices" },
    ],
    caseStudy: {
      hero: "Featured Project",
      architectureDescription:
        "The platform utilizes a decentralized microservices approach to isolate domains such as user management, payment processing, and transaction logging. Spring Security with JWT handles stateless authentication, while Hibernate/JPA manages data persistence with MySQL.",
      architectureFeatures: [
        "API Gateway: Central entry point managing routing, rate limiting, and initial request validation across all microservices.",
        "Auth Service: Handles JWT issuance, validation, and role-based access control using Spring Security for donors and administrators.",
        "Campaign Service: Manages verified school fee and medical bill campaigns with full CRUD operations and status tracking via Spring Data JPA.",
      ],
      challenges: [
        {
          title: "Secure Authentication & Authorization",
          description:
            "Implementing robust role-based security without introducing unacceptable latency was critical. We engineered a stateless authentication model utilizing JSON Web Tokens (JWT) integrated deeply with Spring Security, supporting separate donor and admin roles.",
          code: `@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/v1/auth/**").permitAll()
                .requestMatchers("/api/v1/donations/**").hasRole("USER")
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthFilter(), 
                UsernamePasswordAuthenticationFilter.class);
        
        return http.build();
    }
}`,
        },
      ],
      results: [
        { label: "Donation Tracking", value: "Real-time" },
        { label: "Role-based Access", value: "2 Roles" },
        { label: "Security Breaches", value: "Zero" },
      ],
    },
  },
  {
    slug: "ai-chat-app",
    title: "AI Document Chat App",
    subtitle: "PDF Q&A with Source Citations",
    description:
      "A FastAPI + Next.js application that lets users upload PDF documents and ask questions about their content. Answers are grounded in the document, cite specific source pages, and include short verbatim quotes per cited page for verification.",
    longDescription:
      "Built a full-stack AI-powered document chat application that enables users to upload PDF files and query their contents using natural language. The backend leverages FastAPI with LangChain for document processing, chunking, and retrieval-augmented generation (RAG). Each response is grounded in the actual document content, providing page-level citations and verbatim quotes so users can verify accuracy. The Next.js frontend provides a real-time chat interface with document upload, conversation history, and highlighted source references.",
    period: "Mar 2026 – May 2026",
    status: "Live",
    tags: ["FastAPI", "Next.js", "LangChain", "Python"],
    techTags: [
      "Python",
      "FastAPI",
      "LangChain",
      "Next.js",
      "TypeScript",
      "OpenAI API",
      "RAG",
      "PDF Processing",
      "Vector Store",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi/ai_chat_app",
        icon: "code",
      },
    ],
    metrics: [
      { label: "Stack", value: "Full-Stack" },
      { label: "AI Model", value: "RAG" },
      { label: "Citations", value: "Page-Level" },
    ],
    caseStudy: {
      hero: "AI-Powered Project",
      architectureDescription:
        "The application follows a RAG (Retrieval-Augmented Generation) architecture. PDFs are processed and chunked on upload, then stored as vector embeddings. When a user asks a question, relevant chunks are retrieved and fed as context to the LLM, which generates grounded answers with source page citations and verbatim quotes.",
      architectureFeatures: [
        "Document Pipeline: Handles PDF upload, text extraction, intelligent chunking, and vector embedding generation for efficient semantic search.",
        "RAG Engine: Retrieves the most relevant document chunks for each query using vector similarity, then constructs a grounded prompt with source context for the LLM.",
        "Citation System: Each response includes specific page numbers and short verbatim quotes from the source document, enabling users to verify answers against the original PDF.",
      ],
      challenges: [
        {
          title: "Document-Grounded Response Generation",
          description:
            "Ensuring AI responses stay faithful to the uploaded document content while remaining natural and useful. Implemented a RAG pipeline with strict grounding — every claim in the response must trace back to a specific page in the source PDF.",
          code: `from langchain.chains import RetrievalQA
from langchain.prompts import PromptTemplate

grounded_prompt = PromptTemplate(
    template="""Answer the question based ONLY on the
    following context from the uploaded document.
    
    For each claim, cite the source page number
    and include a short verbatim quote.
    
    Context: {context}
    Question: {question}
    
    Answer with citations:""",
    input_variables=["context", "question"]
)

qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    retriever=vectorstore.as_retriever(
        search_kwargs={"k": 5}
    ),
    chain_type_kwargs={"prompt": grounded_prompt}
)`,
        },
      ],
      results: [
        { label: "Response Accuracy", value: "Grounded" },
        { label: "Source Citations", value: "Per-Page" },
        { label: "Upload Support", value: "Any PDF" },
      ],
    },
  },
  {
    slug: "tasktrack-mobile-app",
    title: "TaskTrack Mobile App",
    subtitle: "Cross-Platform Task Manager",
    description:
      "A cross-platform task management mobile application built with React Native and Expo. TaskTrack enables users to create, manage, and track tasks with location-based features, user profiles, and real-time updates across iOS and Android.",
    longDescription:
      "Designed and developed a cross-platform mobile application for task management using React Native and Expo. The app features task creation with categories, priority levels, and due dates. Integrated location-based services for geo-tagged tasks, user profile management, and real-time synchronization. Built with a focus on smooth native-like performance and intuitive UX across both iOS and Android platforms.",
    period: "Feb 2026 – Mar 2026",
    status: "Stable",
    tags: ["React Native", "Expo", "TypeScript", "Mobile"],
    techTags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Location Services",
      "AsyncStorage",
      "React Navigation",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi/TaskTrackApp",
        icon: "code",
      },
    ],
    metrics: [
      { label: "Platform", value: "iOS + Android" },
      { label: "Framework", value: "Expo" },
      { label: "Features", value: "Location-Based" },
    ],
  },
  {
    slug: "smart-expense-tracker",
    title: "Smart Expense Tracker",
    description:
      "A user-friendly Expense Tracker built with React. Allows users to add new expenses, view them in a clean card layout, and delete entries. Features a modern UI with formatted dates, amount display, and smooth data-handling using React hooks.",
    period: "Nov 2025 – Dec 2025",
    status: "Stable",
    tags: ["React.js", "JavaScript", "CSS3", "HTML5"],
    techTags: ["HTML5", "CSS3", "JavaScript", "React.js", "React Hooks"],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi/Smart-Expense-Tracker-app",
        icon: "code",
      },
    ],
  },
  {
    slug: "music-player-webapp",
    title: "Music Player WebApp",
    subtitle: "Spotify Clone",
    description:
      "A responsive Spotify-inspired music player built with vanilla HTML, CSS, and JavaScript. Features play, pause, skip, and volume controls with a sleek dark UI. Fully responsive design ensures smooth experience across all devices.",
    period: "Aug 2025 – Sep 2025",
    status: "Stable",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive"],
    techTags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Web Audio API"],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi/Music-Player-WebApp",
        icon: "code",
      },
    ],
  },
  {
    slug: "clueso-io-clone",
    title: "Clueso.io Clone",
    subtitle: "Feedback & Insights Platform",
    description:
      "A full-stack clone of Clueso.io — a feedback and insights platform. Built with JavaScript, featuring user feedback collection, data visualization, and real-time insight generation for product teams.",
    period: "Dec 2025",
    status: "Archived",
    tags: ["JavaScript", "Full-Stack", "Node.js", "REST API"],
    techTags: ["JavaScript", "Node.js", "Express.js", "REST API", "HTML5", "CSS3"],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi/Clueso.io",
        icon: "code",
      },
    ],
  },
  {
    slug: "hotel-reservation-system",
    title: "Hotel Reservation System",
    description:
      "A console-based Hotel Reservation System using Core Java and OOP concepts for managing rooms and bookings. Features JDBC-MySQL integration for persistent data, a menu-driven interface with input validation, and full CRUD operations.",
    period: "Oct 2025 – Nov 2025",
    status: "Archived",
    tags: ["Core Java", "JDBC", "MySQL", "OOP"],
    techTags: ["Core Java", "OOP", "JDBC", "MySQL", "Eclipse IDE"],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi/Hotel-Reservation-System",
        icon: "code",
      },
    ],
  },
];