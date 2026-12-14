export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  longDescription?: string;
  status: "Live" | "In Development" | "Stable" | "Archived";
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
  /** Screenshot shown on the case study page (files live in public/images/projects). */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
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
    title: "ImpactSuite AI",
    subtitle: "Multi-tenant SaaS Platform · Ravulapati TecHub",
    description:
      "A multi-tenant SaaS platform for field-force automation and analytics, built as a monorepo of Spring Boot microservices, Python/FastAPI AI services and Next.js user portals. I work on secure authentication, multi-tenant business logic and API integrations across distributed backend services.",
    longDescription:
      "ImpactSuite AI is Ravulapati TecHub's own multi-tenant SaaS product for field-force automation and analytics. I contribute to the monorepo platform that combines Spring Boot microservices, Python/FastAPI AI services and Next.js user portals. I implemented secure authentication, multi-tenant business logic and API integrations across the distributed backend services, and strengthened the backend infrastructure and data pipelines behind the admin, tenant and analytics experiences through performance tuning.",
    period: "Mar 2026 – Present",
    status: "In Development",
    tags: ["Java", "Spring Boot", "Microservices", "Python", "FastAPI", "Next.js"],
    techTags: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Python",
      "FastAPI",
      "Next.js",
      "REST APIs",
      "PostgreSQL",
      "JWT",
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
      { label: "Type", value: "Multi-tenant SaaS" },
      { label: "Architecture", value: "Monorepo" },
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
    slug: "jackpot-slots",
    title: "Jackpot Slots",
    subtitle: "Unity Slot Machine Game · Playable in the Browser",
    description:
      "A classic three-reel slot machine built in Unity 6 and C#, playable in the browser through WebGL. Each spin is settled by a cryptographically secure RNG before the reels move, the payout maths is calculated exactly and checked by a 500,000-spin simulation, and it adds a progressive jackpot, free spins, anticipation and slam stop.",
    longDescription:
      "Built a three-reel, one-payline slot machine in Unity 6 using art provided for an assignment. The game model is pure C# with no Unity reference, so its rules are unit-tested without the engine. When the player spins, a session object settles the whole round in one step (take the stake, draw from a cryptographically secure RNG, evaluate the payline, pay the wallet and jackpot), and only then do the reels animate towards the known result. Reel motion is a time-based state machine with a wind-up, acceleration, jolt-free braking and an overshoot that springs back onto the stop. Bonus features include a progressive jackpot, free spins, anticipation on the last reel, slam stop, a working lever, celebrations with synthesized sound, and progress saved between sessions. The scene, prefabs and animations are generated by an editor script from measurements of the art, and a GitHub Actions workflow publishes the WebGL build to GitHub Pages.",
    period: "Dec 2026",
    status: "Live",
    tags: ["Unity", "C#", "WebGL", "Game Development"],
    techTags: [
      "Unity 6",
      "C#",
      "WebGL",
      "ScriptableObjects",
      "Animator",
      "TextMesh Pro",
      "NUnit",
      "GitHub Actions",
      "GitHub Pages",
      "Python",
      "Node.js",
    ],
    image: {
      src: "/images/projects/jackpot-slots.png",
      alt: "Jackpot Slots running in the browser: three BARs on the payline win 400 credits at a bet of 10",
      width: 1280,
      height: 720,
    },
    links: [
      {
        label: "Play in Browser",
        href: "https://abhaygarodi.github.io/Unity_Slot_Game/",
        icon: "sports_esports",
      },
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi/Unity_Slot_Game",
        icon: "code",
      },
    ],
    metrics: [
      { label: "Engine", value: "Unity 6 · C#" },
      { label: "Platform", value: "WebGL" },
      { label: "Tests", value: "33 Passing" },
    ],
    caseStudy: {
      hero: "Game Project",
      architectureDescription:
        "The project is split into two layers that never mix. SlotGame.Core is pure C# (its assembly definition forbids any UnityEngine reference) and holds the RNG, reel strips, payout rules, wallet, jackpot, session and RTP maths. The Unity layer animates the reels, runs the HUD and popups, plays audio and saves progress. Like the game server behind a real machine, the model settles each spin first and then tells the reels where to land, so the animation can never change an outcome.",
      architectureFeatures: [
        "Game Model: A pure C# session settles each spin in one step: stake, secure random draw, payline evaluation, wallet and jackpot payout, and free spins. It is covered by 33 NUnit EditMode tests that run without the engine.",
        "Reel Presentation: Each reel scrolls a pool of five symbol cells through a masked window. Its motion is a time-based state machine (wind-up, accelerate, spin, brake, settle), so it looks the same at any frame rate. The lever, popups and win effects use Animator clips.",
        "Data & Tooling: Symbols and the machine are ScriptableObjects, so changing a payout or a reel strip updates the game, the paytable and its RTP figures. An editor script builds the scene, prefabs and animations from the art, and GitHub Actions publishes the WebGL build.",
      ],
      challenges: [
        {
          title: "A Fair, Unpredictable Spin",
          description:
            "System.Random and UnityEngine.Random can be predicted from past results, which a slot machine can't allow. The RNG wraps the platform's cryptographically secure generator, which maps to crypto.getRandomValues in the browser. Taking a 32-bit value modulo 20 would slightly favour some reel stops, so it uses rejection sampling to make every stop exactly equally likely, and a chi-square test checks that the output is uniform. The RNG sits behind an interface, so tests use a seeded generator and are reproducible.",
          code: `// CryptoRandomNumberGenerator: unbiased draw from a CSPRNG.
public int NextInt(int maxExclusive)
{
    // A raw 32-bit value modulo N favours small results whenever
    // 2^32 is not a multiple of N ("modulo bias"). Only accept values
    // below the largest multiple of N that fits in 32 bits.
    ulong range = (ulong)maxExclusive;
    ulong acceptBelow = TwoToThe32 - (TwoToThe32 % range);

    while (true)
    {
        _generator.GetBytes(_buffer);
        uint sample = BitConverter.ToUInt32(_buffer, 0);
        if (sample < acceptBelow)
        {
            return (int)(sample % range);
        }
    }
}`,
        },
        {
          title: "Animation That Can't Change the Result",
          description:
            "When the player spins, the session takes the stake, draws the outcome, evaluates the payline and pays out before any reel moves, and progress is saved at that point. The reels are only told which stop to land on. Closing the tab mid-spin can't lose a win, and the rules can be tested without Unity running.",
          code: `// SlotSession: the authoritative model, settled before the reels move.
// 1. Pay for the spin: either consume a free spin or debit the wallet.
bool isFreeSpin = HasFreeSpins;
int stake;
if (isFreeSpin)
{
    stake = FreeSpinBet;
    FreeSpinsRemaining--;
}
else
{
    stake = requestedBet;
    Wallet.TryDebit(stake);
    Jackpot.Contribute(stake); // Only real wagers fund the progressive pool.
}

// 2. Draw the outcome and evaluate the payline.
SpinOutcome outcome = _outcomeGenerator.Generate();
WinResult win = _payoutEvaluator.Evaluate(outcome.PaylineSymbols, stake);

// 3. Settle: jackpot, wallet, and any free spins.
int jackpotWon = win.AwardsJackpot ? Jackpot.Claim() : 0;
int totalPayout = win.LinePayout + jackpotWon;
if (totalPayout > 0)
{
    Wallet.Credit(totalPayout);
}`,
        },
        {
          title: "Reels That Stop Smoothly and On Time",
          description:
            "Braking uses a cubic ease-out whose starting speed equals the spin speed, so there's no visible jolt, and it aims slightly past the target before springing back. Waiting for the target symbol to come round could take up to a full turn of the strip and make stop timing uneven, so the strip is re-indexed while it is a blur at top speed, which is how video slots do it. Everything the player can read as the reel slows down comes from the real strip, in order.",
          code: `// ReelView: plan a braking curve that lands exactly on the target stop.
private void PlanLanding(int targetStop)
{
    double fraction = _position - Math.Floor(_position);

    // Smallest distance >= the minimum that keeps the current fraction,
    // so no symbol cell visibly jumps when the strip is re-indexed.
    double brakeDistance = Math.Ceiling(motion.MinimumBrakeDistance + fraction) - fraction;

    int turns = (int)Math.Ceiling(brakeDistance / _strip.Length);
    _landingPosition = targetStop + (double)_strip.Length * turns;
    _position = _landingPosition - brakeDistance;

    // Cubic ease-out starts at velocity 3D/T: pick T so it equals the spin speed.
    _brakeDistance = brakeDistance + motion.OvershootDistance;
    _brakeDuration = (float)(3.0 * _brakeDistance / Math.Max(Speed, 0.01f));
}`,
        },
        {
          title: "Payout Maths You Can Check",
          description:
            "Each reel has 20 equally likely stops: 10 Cherry, 5 Bell, 3 BAR and 2 Seven. The chance of three of a symbol is the product of its frequency on each reel, so three 7s land once in 1,000 spins. Three Bells award free spins, which form a geometric series: one paid spin leads to 1 / (1 − 0.078) ≈ 1.085 spins on average. RtpCalculator derives a hit frequency of 14.5% and a return to player of 91.6% (about 93.6% with the jackpot), a 500,000-spin simulation confirms that real play matches, and the in-game paytable recomputes these figures from the config.",
        },
      ],
      results: [
        { label: "Return to Player", value: "91.6%" },
        { label: "Unit Tests", value: "33" },
        { label: "Hit Frequency", value: "14.5%" },
      ],
    },
  },
  {
    slug: "shanmukha-app",
    title: "Shanmukha App & Portal",
    subtitle: "Field-Force Operations · Client: Shanmukha Agritec",
    description:
      "A mobile app and web portal for Shanmukha Agritec's enterprise and field-force operations. I engineered the Spring Boot microservices and REST APIs behind it, with role-based access control securing the React Native and Next.js clients.",
    longDescription:
      "I lead the backend of the Shanmukha App & Portal, built for the client Shanmukha Agritec. I engineered microservices and RESTful APIs in Spring Boot for core business logic, user management and enterprise data flows, and implemented role-based access control (RBAC) and authentication securing the mobile (React Native) and web (Next.js) clients. I optimized Hibernate/JPA persistence and the PostgreSQL/MySQL schemas, reducing query response times for field-force operations, and streamlined end-to-end API integration with the cross-platform frontends for real-time data sync and enterprise reporting.",
    period: "Mar 2026 – Present",
    status: "Live",
    tags: ["Java", "Spring Boot", "PostgreSQL", "React Native", "Next.js", "RBAC"],
    techTags: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Hibernate/JPA",
      "PostgreSQL",
      "MySQL",
      "React Native",
      "Next.js",
      "REST APIs",
      "RBAC",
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
      { label: "Client", value: "Shanmukha Agritec" },
      { label: "Access", value: "RBAC" },
    ],
  },
  {
    slug: "micro-donation-platform",
    title: "Micro-Donation Platform",
    subtitle: "School Fees & Medical Bills · C-DAC Hyderabad",
    description:
      "A secure microservices-based platform enabling transparent funding for verified school fees and medical bills, with JWT authentication and RBAC through Spring Security, and React.js dashboards for real-time donation and impact tracking.",
    longDescription:
      "Built at C-DAC Hyderabad: a secure, microservices-based platform that enables transparent funding for verified school fees and medical bills. I implemented JWT authentication and role-based access control with Spring Security, built Hibernate/JPA REST services for campaigns and transactions, and created a responsive React.js frontend with Chart.js and Recharts dashboards for real-time donation and impact tracking.",
    period: "Jan 2026 – Feb 2026",
    status: "Live",
    tags: ["Spring Boot", "Microservices", "Spring Security", "React.js", "MySQL"],
    techTags: [
      "Spring Boot",
      "Spring Security",
      "JWT",
      "Hibernate/JPA",
      "Microservices",
      "MySQL",
      "React.js",
      "Bootstrap",
      "Chart.js",
      "Recharts",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/abhaygarodi/MicroLift",
        icon: "code",
      },
      {
        label: "Live Demo",
        href: "https://micro-lift.vercel.app/",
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