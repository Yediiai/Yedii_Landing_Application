export interface IndustryData {
  slug: string;
  title: string;
  shortDesc: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  challenges: {
    title: string;
    desc: string;
  }[];
  capabilities: {
    title: string;
    desc: string;
  }[];
  workflows: {
    title: string;
    customerQuery: string;
    aiResponse: string;
  }[];
  commonInquiries: string[];
  relevantUseCases: {
    title: string;
    slug: string;
  }[];
  outcomes: {
    metric: string;
    label: string;
    desc: string;
  }[];
}

export const INDUSTRIES_LIST: IndustryData[] = [
  {
    slug: "retail-ecommerce",
    title: "Retail & E-commerce",
    shortDesc: "Order management, product inquiries, returns, refunds, and delivery assistance.",
    badge: "By Industry • Retail & E-commerce",
    heroTitle: "Omnichannel customer care for modern digital brands and global retailers",
    heroSubtitle: "Deliver personalized shopping assistance, resolve order tracking questions in seconds, and streamline returns across web and messaging channels with zero seasonal bottlenecks.",
    challenges: [
      { title: "Holiday Peak Volumes", desc: "Holiday campaigns cause massive spikes in order status inquiries that overwhelm manual support teams." },
      { title: "High Cart Abandonment", desc: "Unanswered sizing, ingredient, or compatibility questions lead customers to leave before checkout." },
      { title: "Return Logistics Complexity", desc: "Ambiguous return policies cause friction, dispute chargebacks, and frustrated shoppers." },
    ],
    capabilities: [
      { title: "Real-Time Tracking & WISMO", desc: "Connect carrier APIs to provide automated delivery status, tracking numbers, and arrival estimates." },
      { title: "Product Catalog Search", desc: "Understand conversational search queries and surface exact items matching sizing, color, or budget." },
      { title: "Automated Return Authorization", desc: "Verify return eligibility windows, provide packing slips, and generate exchange links instantly." },
      { title: "Personalized Product Guidance", desc: "Recommend accessories, complementary items, and care instructions based on purchase context." },
    ],
    workflows: [
      {
        title: "Order Tracking & Delivery Status",
        customerQuery: "Can you tell me where order #99283 is? I need it before Friday.",
        aiResponse: "Your order #99283 was dispatched via FedEx Express (tracking #482910) and is currently at the regional distribution center. Estimated delivery is tomorrow, Thursday by 3:00 PM.",
      },
      {
        title: "Returns & Exchanges",
        customerQuery: "The medium jacket is slightly tight. How do I exchange it for a large?",
        aiResponse: "We can help you exchange that jacket for a Large right away! We have reserved the Large in stock. Click here to download your prepaid return label — once scanned at drop-off, the new size will ship immediately.",
      },
    ],
    commonInquiries: [
      "Where is my package and what is the tracking number?",
      "Can I change the delivery address on an existing order?",
      "What is your return policy for international orders?",
      "How do your shoe sizes compare to standard US sizing?",
      "Do you offer student discounts or promotional coupon codes?",
    ],
    relevantUseCases: [
      { title: "E-commerce Support", slug: "ecommerce" },
      { title: "Customer Support", slug: "customer-support" },
      { title: "Sales Assistance", slug: "sales-assistance" },
    ],
    outcomes: [
      { metric: "84%", label: "WISMO Deflection", desc: "Automate routine shipping inquiries without human intervention." },
      { metric: "+22%", label: "Repurchase Rate", desc: "Seamless return experiences increase repeat customer loyalty." },
      { metric: "< 30s", label: "Average Handle Time", desc: "Immediate responses across all global time zones." },
    ],
  },
  {
    slug: "saas-technology",
    title: "SaaS & Technology",
    shortDesc: "Product documentation, technical troubleshooting, subscription support, and account assistance.",
    badge: "By Industry • SaaS & Technology",
    heroTitle: "High-precision AI support for software platforms, cloud tools, and developer APIs",
    heroSubtitle: "Empower software users to navigate features, troubleshoot API integrations, manage team workspaces, and resolve billing questions with code-aware accuracy and zero hallucinations.",
    challenges: [
      { title: "Repetitive Setup & Onboarding", desc: "Trial users stall during initial configuration if documentation is hard to navigate." },
      { title: "Developer Integration Roadblocks", desc: "API key, webhook signature, and SDK errors consume valuable senior engineering hours." },
      { title: "Team Permission & SSO Questions", desc: "Enterprise account expansion is hindered by basic questions on RBAC and SAML configurations." },
    ],
    capabilities: [
      { title: "Code & Syntax Aware", desc: "Render formatted curl, JavaScript, Python, and JSON snippets derived from verified documentation." },
      { title: "Multi-Version Docs Indexing", desc: "Ensure answers accurately reflect API versioning, deprecated endpoints, and migration guides." },
      { title: "RBAC & Admin Walkthroughs", desc: "Provide step-by-step clicks for workspace settings, seat assignments, and security audit logs." },
      { title: "Jira & GitHub Defect Escalation", desc: "Format reproducible bug reports with browser logs and stack traces directly into developer backlogs." },
    ],
    workflows: [
      {
        title: "API Webhook Debugging",
        customerQuery: "Our endpoint keeps returning 403 Forbidden when receiving your webhook events.",
        aiResponse: "A 403 Forbidden error on webhooks typically indicates header signature verification failed. Verify that you are computing the HMAC SHA-256 hash using the raw unparsed request body string rather than the parsed JSON object.",
      },
      {
        title: "Workspace Member Permissions",
        customerQuery: "How can I grant a developer permission to configure webhooks without giving them billing access?",
        aiResponse: "You can assign the 'Developer' role. In Settings > Team Members, click 'Edit Role' next to their email and select 'Developer'. This permits API key and webhook management while restricting billing and invoice history to Workspace Owners.",
      },
    ],
    commonInquiries: [
      "How do I rotate our production API secret without downtime?",
      "Can we configure SAML single sign-on with Okta or Azure AD?",
      "What are the rate limits on your batch ingestion endpoints?",
      "How do prorated charges work when adding seats mid-month?",
      "Where can I find sample code for Node.js WebSocket streaming?",
    ],
    relevantUseCases: [
      { title: "Technical Support", slug: "technical-support" },
      { title: "Customer Success", slug: "customer-success" },
      { title: "Billing & Subscription Support", slug: "billing-support" },
    ],
    outcomes: [
      { metric: "68%", label: "Faster API Activation", desc: "Developers resolve configuration hurdles independently." },
      { metric: "-45%", label: "Senior Engineer Ticket Burden", desc: "Core developers stay focused on building platform features." },
      { metric: "99.8%", label: "Answer Grounding", desc: "Strict RAG verification prevents inaccurate technical advice." },
    ],
  },
  {
    slug: "travel-hospitality",
    title: "Travel & Hospitality",
    shortDesc: "Booking inquiries, reservation information, cancellations, and guest assistance.",
    badge: "By Industry • Travel & Hospitality",
    heroTitle: "Seamless guest communication from pre-booking discovery to post-checkout",
    heroSubtitle: "Assist travelers with real-time room availability, policy clarification, check-in instructions, and itinerary changes across all languages and time zones.",
    challenges: [
      { title: "Multilingual Guest Demands", desc: "International guests require immediate answers in their native language across diverse time zones." },
      { title: "Last-Minute Schedule Changes", desc: "Weather delays and flight cancellations create sudden surges in urgent rescheduling inquiries." },
      { title: "Repetitive Amenity Questions", desc: "Staff spend hours answering basic questions about parking, breakfast hours, and pet policies." },
    ],
    capabilities: [
      { title: "Native Multi-Language Understanding", desc: "Interact fluently in 95+ languages with automated cultural idiom localization." },
      { title: "Reservation & Cancellation Rules", desc: "Clarify non-refundable vs flexible booking windows and process change requests automatically." },
      { title: "Local Concierge Recommendations", desc: "Share curated recommendations for dining, airport shuttles, and local attractions from hotel guides." },
      { title: "Digital Check-In Guidance", desc: "Provide keyless entry codes, Wi-Fi credentials, and parking directions before guest arrival." },
    ],
    workflows: [
      {
        title: "Late Check-in & Parking Instructions",
        customerQuery: "Our flight lands late. How do we check in at 1:00 AM, and is parking available?",
        aiResponse: "Our front desk is staffed 24/7, so you can check in anytime! Secure underground parking is available on-site at $25/night with electric vehicle charging stations on Level B2. Just present your reservation name upon arrival at the gate.",
      },
      {
        title: "Flexible Cancellation Request",
        customerQuery: "Can we cancel our weekend stay without penalty due to a family emergency?",
        aiResponse: "Under our Flexible Rate policy, cancellations made at least 48 hours prior to check-in (Friday 3:00 PM) receive a 100% full refund. Would you like me to guide you through cancelling this reservation or rescheduling for a future date?",
      },
    ],
    commonInquiries: [
      "What are the check-in and check-out times, and can we request a late checkout?",
      "Are pets allowed in the standard king suites, and what is the fee?",
      "Do you provide an airport shuttle service between Terminal 2 and the property?",
      "Is high-speed Wi-Fi included and is it suitable for video calls?",
      "What breakfast options are provided for guests with dietary restrictions?",
    ],
    relevantUseCases: [
      { title: "Customer Support", slug: "customer-support" },
      { title: "Sales Assistance", slug: "sales-assistance" },
      { title: "Billing & Subscription Support", slug: "billing-support" },
    ],
    outcomes: [
      { metric: "95+", label: "Languages Supported", desc: "Native understanding for international travelers worldwide." },
      { metric: "78%", label: "Guest Inquiry Deflection", desc: "Front desk staff spend less time on routine phone calls." },
      { metric: "4.9/5", label: "Guest Satisfaction", desc: "Immediate answers create welcoming, stress-free hospitality." },
    ],
  },
  {
    slug: "education",
    title: "Education & EdTech",
    shortDesc: "Admissions inquiries, course information, enrollment guidance, and student support.",
    badge: "By Industry • Education & EdTech",
    heroTitle: "Empower students, faculty, and prospective applicants with 24/7 academic guidance",
    heroSubtitle: "Automate admissions triage, guide students through course registration milestones, clarify financial aid paperwork, and deliver instant campus navigation assistance.",
    challenges: [
      { title: "Admissions Deadline Surges", desc: "Prospective applicants inundate admissions teams with repetitive prerequisite questions." },
      { title: "Complex Financial Aid Steps", desc: "Students get confused by FAFSA forms, scholarship criteria, and tuition payment dates." },
      { title: "Dispersed Academic Information", desc: "Syllabi, course schedules, and library resources scattered across complex university portals." },
    ],
    capabilities: [
      { title: "Admissions Pre-Screening", desc: "Walk applicants through GPA cutoffs, standardized testing guidelines, and submission checklists." },
      { title: "Curriculum & Course Discovery", desc: "Help students match academic interests with upcoming semester electives and degree tracks." },
      { title: "Financial Aid Step Guidance", desc: "Provide clear explanations of tuition schedules, payment plans, and scholarship deadlines." },
      { title: "Student Portal Troubleshooting", desc: "Assist students with password resets, LMS access, and student ID card issuing procedures." },
    ],
    workflows: [
      {
        title: "Admissions Prerequisite Inquiries",
        customerQuery: "Do I need to submit GRE scores for the Master in Data Science program this fall?",
        aiResponse: "For the Fall 2026 intake, GRE scores are optional for applicants with an accredited undergraduate STEM degree with a GPA of 3.2 or above. If your GPA is below 3.2, submitting quantitative scores is recommended to strengthen your application.",
      },
      {
        title: "Tuition Payment Plan Enrollment",
        customerQuery: "How do I split my semester tuition into monthly payments?",
        aiResponse: "You can enroll in the 4-Month Deferred Tuition Plan via the Student Accounts Portal. In the portal, navigate to 'Billing & Payments' and select 'Enroll in Payment Plan' before the September 1st tuition deadline.",
      },
    ],
    commonInquiries: [
      "When is the priority application deadline for international students?",
      "How do I transfer credit units earned from a community college?",
      "Where can I find the academic calendar for semester break dates?",
      "How do I schedule an advising appointment with my faculty advisor?",
      "What software and hardware requirements are needed for online courses?",
    ],
    relevantUseCases: [
      { title: "Customer Success", slug: "customer-success" },
      { title: "Customer Support", slug: "customer-support" },
      { title: "Sales Assistance", slug: "sales-assistance" },
    ],
    outcomes: [
      { metric: "3.5x", label: "Faster Application Completion", desc: "Prospective students get answers before deadline drop-offs." },
      { metric: "72%", label: "Admissions Deflection", desc: "Staff focus on personalized applicant interviews." },
      { metric: "24/7", label: "Student Coverage", desc: "Help available during late-night study sessions." },
    ],
  },
  {
    slug: "logistics",
    title: "Logistics & Supply Chain",
    shortDesc: "Shipment tracking, delivery updates, operational inquiries, and logistics assistance.",
    badge: "By Industry • Logistics & Supply Chain",
    heroTitle: "Intelligent freight, delivery, and supply chain tracking for modern logistics",
    heroSubtitle: "Deliver automated cargo tracking, clarify customs documentation requirements, resolve dispatch delays, and streamline warehouse carrier coordination around the clock.",
    challenges: [
      { title: "High-Urgency Freight Delays", desc: "Shippers and consignees demand instant location and temperature logs for time-critical cargo." },
      { title: "Customs & Compliance Paperwork", desc: "Missing bills of lading, harmonized tariff codes, or declarations cause border clearance bottlenecks." },
      { title: "Fragmented Carrier Communications", desc: "Brokers and dispatchers juggle hundreds of daily status phone calls and emails." },
    ],
    capabilities: [
      { title: "Multi-Modal Freight Tracking", desc: "Provide real-time updates across ocean container, air cargo, and intermodal trucking stages." },
      { title: "Documentation Verification", desc: "Guide shippers through Commercial Invoice, Certificate of Origin, and Hazardous Materials filings." },
      { title: "Dispatch & Detention Alerting", desc: "Explain demurrage schedules, driver check-in protocols, and loading dock appointment slots." },
      { title: "Exception Management", desc: "Classify weather disruptions vs port congestion and recommend rerouting alternatives." },
    ],
    workflows: [
      {
        title: "Container Customs Clearance Tracking",
        customerQuery: "What is the status of container MSCU829104 at the Port of Long Beach?",
        aiResponse: "Container MSCU829104 completed US Customs clearance at 08:30 AM today. It is currently staged in Yard Block 4 at the Pier T terminal. The driver gate pass is valid for pickup until 5:00 PM tomorrow without demurrage charges.",
      },
      {
        title: "Hazardous Material Shipping Requirements",
        customerQuery: "What paperwork is required to ship lithium-ion batteries by air freight?",
        aiResponse: "Lithium-ion battery air shipments require an approved Dangerous Goods Declaration (DGD), UN3480 classification markings, and compliance with IATA Section IA packing instructions with charge state below 30%.",
      },
    ],
    commonInquiries: [
      "Where is our bill of lading (BOL) and when was it signed?",
      "What are the free-time allowances before demurrage begins at the terminal?",
      "How do we file a freight claim for damaged pallets upon delivery?",
      "Can we schedule a dedicated liftgate delivery for a non-dock facility?",
      "What is the fuel surcharge percentage for current regional ground freight?",
    ],
    relevantUseCases: [
      { title: "E-commerce Support", slug: "ecommerce" },
      { title: "Customer Support", slug: "customer-support" },
      { title: "Technical Support", slug: "technical-support" },
    ],
    outcomes: [
      { metric: "86%", label: "Check-Call Deflection", desc: "Shippers self-serve tracking without calling dispatchers." },
      { metric: "-50%", label: "Customs Delay Time", desc: "Accurate documentation guidance avoids port holds." },
      { metric: "24/7", label: "Fleet Availability", desc: "Instant carrier coordination across all transit hubs." },
    ],
  },
  {
    slug: "saas-software",
    title: "SaaS & Software",
    shortDesc: "Documentation-heavy businesses with recurring product questions.",
    badge: "By Industry • SaaS & Software",
    heroTitle: "AI customer support for SaaS and software teams",
    heroSubtitle: "Connect your help docs, release notes, and onboarding PDFs so users get clear answers to recurring product questions without waiting in a queue.",
    challenges: [
      { title: "Recurring How-To Questions", desc: "Support teams spend hours answering the same setup, permissions, and feature questions every day." },
      { title: "Sprawling Product Docs", desc: "Users struggle to find specific answers across help articles, changelogs, and PDF guides." },
      { title: "Slow First Response", desc: "Trial and paid users stall during onboarding when answers take hours instead of seconds." },
    ],
    capabilities: [
      { title: "Website & Sitemap Indexing", desc: "Connect your documentation portal and help center URLs to keep your agent grounded in your product docs." },
      { title: "PDF & Guide Ingestion", desc: "Upload onboarding PDFs, security whitepapers, and product manuals as knowledge sources." },
      { title: "Configurable AI Models", desc: "Choose the AI model and temperature that best fits your product tone and reasoning needs." },
      { title: "AI Playground Testing", desc: "Test real user questions and refine system prompts before embedding your support widget." },
    ],
    workflows: [
      {
        title: "Workspace Setup Guidance",
        customerQuery: "How do I invite team members and assign roles in my workspace?",
        aiResponse: "Open Settings > Team Members, click Invite, enter their email addresses, and select Admin or Member access based on your workspace documentation.",
      },
      {
        title: "Plan & Feature Clarification",
        customerQuery: "Does our current plan include custom branding on the widget?",
        aiResponse: "Based on your documentation, widget colors, typography, and layout options can be configured in the Widget Builder. Let me know if you would like the setup guide.",
      },
    ],
    commonInquiries: [
      "How do I configure single sign-on or team permissions?",
      "Where can I find the quickstart guide for new users?",
      "How do I export data or manage billing settings?",
      "What is the difference between your workspace roles?",
    ],
    relevantUseCases: [
      { title: "Customer Support", slug: "customer-support" },
      { title: "Technical Support", slug: "technical-support" },
      { title: "Customer Success", slug: "customer-success" },
    ],
    outcomes: [],
  },
  {
    slug: "technical-support",
    title: "Technical Support",
    shortDesc: "Strong match for technical manuals, API documentation, and troubleshooting guides.",
    badge: "By Industry • Technical Support",
    heroTitle: "Grounded AI assistance for technical manuals and documentation",
    heroSubtitle: "Train your AI agent on API references, troubleshooting guides, and technical PDFs so developers and customers can resolve issues faster.",
    challenges: [
      { title: "Dense Technical Manuals", desc: "Customers and developers often miss critical configuration steps buried inside long docs." },
      { title: "Repetitive Troubleshooting", desc: "Engineers get pulled away from core work to answer documented setup and error questions." },
      { title: "Inconsistent Answers", desc: "Generic chatbots guess when they lack direct grounding in your technical documentation." },
    ],
    capabilities: [
      { title: "Technical Docs & PDF Ingestion", desc: "Index API documentation pages, developer portals, and technical PDF manuals into vector embeddings." },
      { title: "Reranking & Vector Retrieval", desc: "Configure embedding dimensions and reranking to surface the most relevant technical passages." },
      { title: "Model Comparison in Playground", desc: "Compare responses side by side across supported AI models before going live." },
      { title: "Shared Team Inbox", desc: "Review escalated technical conversations with AI summaries and full context." },
    ],
    workflows: [
      {
        title: "Authentication Troubleshooting",
        customerQuery: "I am getting a 401 unauthorized error when calling the API.",
        aiResponse: "According to the API reference, verify that your Authorization header uses the Bearer token format and that your API key matches the active environment.",
      },
      {
        title: "Configuration Walkthrough",
        customerQuery: "How do I restrict the chat widget to my production domain?",
        aiResponse: "In your agent configuration, add your production domain to the allowed origins list so requests from other domains are blocked.",
      },
    ],
    commonInquiries: [
      "What are the required headers for authenticating API requests?",
      "How do I configure allowed domains for the web widget?",
      "Where can I find the installation snippet for my website?",
      "Why is my knowledge source failing to index?",
    ],
    relevantUseCases: [
      { title: "Technical Support", slug: "technical-support" },
      { title: "Customer Support", slug: "customer-support" },
      { title: "Customer Success", slug: "customer-success" },
    ],
    outcomes: [],
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    shortDesc: "Large opportunity for product discovery and shopping assistance.",
    badge: "By Industry • E-commerce",
    heroTitle: "AI shopping and customer assistance for e-commerce brands",
    heroSubtitle: "Connect your product pages, sizing guides, and store policies so shoppers get instant answers while browsing your storefront.",
    challenges: [
      { title: "Pre-Purchase Hesitation", desc: "Shoppers abandon carts when sizing, shipping, or material details are hard to find." },
      { title: "High Policy Question Volume", desc: "Support queues fill up with repetitive questions about shipping timelines and return windows." },
      { title: "After-Hours Browsing", desc: "Global customers shop around the clock when human support teams are offline." },
    ],
    capabilities: [
      { title: "Storefront & Policy Indexing", desc: "Crawl your product pages, FAQs, shipping policies, and return guides from your website." },
      { title: "Custom Branded Widget", desc: "Match your storefront look with custom colors, typography, and corner styles in the Builder." },
      { title: "System Prompt Tone Control", desc: "Set a helpful, on-brand tone for product discovery and shopping guidance." },
      { title: "Conversation Analytics", desc: "Track visitor questions, sentiment, and usage by country in Analytics." },
    ],
    workflows: [
      {
        title: "Product & Sizing Guidance",
        customerQuery: "Is this backpack water-resistant and does it fit a 16-inch laptop?",
        aiResponse: "Based on the product guide, the commuter backpack features water-resistant fabric and a padded sleeve sized for laptops up to 16 inches.",
      },
      {
        title: "Shipping & Return Policy",
        customerQuery: "What is your return window for unworn items?",
        aiResponse: "According to our store policy, unworn items in original packaging can be returned within 30 days of delivery.",
      },
    ],
    commonInquiries: [
      "What are your shipping options and estimated delivery times?",
      "How do I start a return or exchange?",
      "Which size should I choose based on your size chart?",
      "Do you ship internationally?",
    ],
    relevantUseCases: [
      { title: "E-commerce Support", slug: "ecommerce" },
      { title: "Sales Assistance", slug: "sales-assistance" },
      { title: "Customer Support", slug: "customer-support" },
    ],
    outcomes: [],
  },
  {
    slug: "customer-support",
    title: "Customer Support",
    shortDesc: "Applicable across nearly every business category.",
    badge: "By Industry • Customer Support",
    heroTitle: "AI-powered customer support for modern businesses",
    heroSubtitle: "Turn your website, help articles, and PDFs into an AI support agent that answers common customer questions and keeps your team Inbox organized.",
    challenges: [
      { title: "Repetitive Ticket Backlogs", desc: "Teams spend most of their day answering routine questions already covered in help docs." },
      { title: "Slow Response Times", desc: "Customers expect immediate answers instead of waiting hours for an email reply." },
      { title: "Scattered Knowledge", desc: "Important answers live across web pages, sitemaps, and downloadable PDFs." },
    ],
    capabilities: [
      { title: "Unified Knowledge Sources", desc: "Combine website URLs, sitemaps, and PDFs into a single searchable knowledge base." },
      { title: "Interactive AI Playground", desc: "Test prompts, adjust temperature, and verify responses before publishing." },
      { title: "Website Chat Widget", desc: "Embed a customizable chat widget on your site with a single script tag." },
      { title: "Team Inbox & Summaries", desc: "Filter open and resolved conversations with AI-generated summaries and sentiment." },
    ],
    workflows: [
      {
        title: "Policy & Account Assistance",
        customerQuery: "How do I update my billing email address?",
        aiResponse: "You can update your billing email under Account Settings > Billing. Save your changes to receive future invoices at the new address.",
      },
      {
        title: "Instant FAQ Resolution",
        customerQuery: "What are your support hours?",
        aiResponse: "Our AI assistant is available 24/7, and our team reviews escalated inquiries during business hours listed on our Contact page.",
      },
    ],
    commonInquiries: [
      "How do I reset my password or update account details?",
      "Where can I download my invoices?",
      "How can I contact your team for an urgent issue?",
      "What are your standard service terms and policies?",
    ],
    relevantUseCases: [
      { title: "Customer Support", slug: "customer-support" },
      { title: "Technical Support", slug: "technical-support" },
      { title: "Customer Success", slug: "customer-success" },
    ],
    outcomes: [],
  },
  {
    slug: "sales-assistance",
    title: "Sales Assistance",
    shortDesc: "Product information, pricing, and pre-sales questions.",
    badge: "By Industry • Sales Assistance",
    heroTitle: "Answer product and pricing questions while prospects are on your site",
    heroSubtitle: "Connect your product pages, pricing docs, and feature brochures so visitors get accurate pre-sales answers right inside your website widget.",
    challenges: [
      { title: "Unanswered Pre-Sales Questions", desc: "Prospects leave when they cannot quickly verify features, compatibility, or pricing details." },
      { title: "Repetitive Qualification Chats", desc: "Sales teams answer the same baseline product questions before discovery calls." },
      { title: "After-Hours Global Traffic", desc: "Visitors in other time zones evaluate your product outside local office hours." },
    ],
    capabilities: [
      { title: "Product & Pricing Knowledge", desc: "Index your product pages, comparison guides, and PDF brochures for instant answers." },
      { title: "Custom Greeting & Prompts", desc: "Configure suggested questions and system instructions tailored to prospective buyers." },
      { title: "Multi-Model Configuration", desc: "Select the AI model that delivers the clearest, most accurate product explanations." },
      { title: "Inbox & Visitor Insights", desc: "Review prospect conversations, sentiment, and visitor location in the shared Inbox." },
    ],
    workflows: [
      {
        title: "Plan & Feature Comparison",
        customerQuery: "Which plan includes custom widget styling and multiple knowledge sources?",
        aiResponse: "Based on our published plan details, you can compare included features on the Pricing page or share your team size so we can point you to the right tier.",
      },
      {
        title: "Security & Setup Questions",
        customerQuery: "How long does it take to add the widget to a website?",
        aiResponse: "Once your agent is configured and tested in the Playground, you can embed it by adding the widget script tag to your site.",
      },
    ],
    commonInquiries: [
      "What features are included in each pricing tier?",
      "Can I test the AI agent before deploying it to visitors?",
      "What types of documents can I upload?",
      "How do I get in touch with your team for custom requirements?",
    ],
    relevantUseCases: [
      { title: "Sales Assistance", slug: "sales-assistance" },
      { title: "Customer Support", slug: "customer-support" },
      { title: "E-commerce Support", slug: "ecommerce" },
    ],
    outcomes: [],
  },
  {
    slug: "customer-success",
    title: "Customer Success",
    shortDesc: "Product education and customer adoption.",
    badge: "By Industry • Customer Success",
    heroTitle: "Accelerate product education and customer adoption",
    heroSubtitle: "Help customers learn workflows, discover features, and resolve onboarding questions using your playbooks, help center, and training PDFs.",
    challenges: [
      { title: "Onboarding Drop-Off", desc: "New customers stall when setup guides and best practices are hard to navigate." },
      { title: "Underused Features", desc: "Customers miss key capabilities because they rarely read long help center manuals." },
      { title: "Manual Training Load", desc: "Success managers repeat the same walkthroughs across dozens of accounts." },
    ],
    capabilities: [
      { title: "Training Guides & Docs RAG", desc: "Connect onboarding playbooks, help articles, and training PDFs into one knowledge base." },
      { title: "Guided Suggested Questions", desc: "Surface common onboarding questions directly inside the chat widget." },
      { title: "Prompt & Tone Tuning", desc: "Configure step-by-step instructional responses in the AI Playground." },
      { title: "Adoption & Sentiment Analytics", desc: "Monitor conversation volume, confidence, and user satisfaction over time." },
    ],
    workflows: [
      {
        title: "Feature Discovery",
        customerQuery: "How can I compare how two AI models answer the same customer question?",
        aiResponse: "Open the AI Playground and switch to Model Comparison mode to test your prompt side by side across different models.",
      },
      {
        title: "Onboarding Checklist Help",
        customerQuery: "What should I do first after creating my agent?",
        aiResponse: "After naming your agent, connect your website or PDF knowledge sources, test responses in the Playground, and customize your widget in the Builder.",
      },
    ],
    commonInquiries: [
      "How do I structure documents for better AI answers?",
      "Where can I view customer sentiment and conversation summaries?",
      "How do I update my agent when our product documentation changes?",
      "Can I customize the widget greeting for new users?",
    ],
    relevantUseCases: [
      { title: "Customer Success", slug: "customer-success" },
      { title: "Customer Support", slug: "customer-support" },
      { title: "Technical Support", slug: "technical-support" },
    ],
    outcomes: [],
  },
  {
    slug: "travel-hospitality",
    title: "Travel & Hospitality",
    shortDesc: "Policies, facilities, travel packages, and guest information.",
    badge: "By Industry • Travel & Hospitality",
    heroTitle: "24/7 guest and traveler assistance grounded in your property docs",
    heroSubtitle: "Connect your hotel policies, facility guides, and travel package PDFs so guests get instant answers about check-in, amenities, and itineraries.",
    challenges: [
      { title: "Repetitive Guest Questions", desc: "Front-desk and concierge teams answer the same check-in, parking, and amenity questions daily." },
      { title: "Detailed Package & Policy Docs", desc: "Travelers want quick clarity on cancellation rules, inclusions, and seasonal schedules." },
      { title: "Around-the-Clock Inquiries", desc: "International travelers ask questions across time zones before and during their trip." },
    ],
    capabilities: [
      { title: "Property & Package Knowledge", desc: "Ingest hotel pages, amenity guides, and travel package PDFs into your AI agent." },
      { title: "Policy-Grounded Answers", desc: "Ensure responses reflect your published cancellation, check-in, and pet policies." },
      { title: "Branded Guest Widget", desc: "Embed a clean, mobile-friendly chat widget on your booking or property website." },
      { title: "Shared Team Inbox", desc: "Review guest conversations, summaries, and visitor location in one place." },
    ],
    workflows: [
      {
        title: "Property & Amenity Info",
        customerQuery: "What time is check-in and is airport shuttle service available?",
        aiResponse: "According to our guest guide, check-in begins at 3:00 PM and shuttle schedules are listed in our Airport Transfers section.",
      },
      {
        title: "Travel Package Details",
        customerQuery: "What is included in the 5-day coastal package?",
        aiResponse: "Based on the package brochure, the 5-day itinerary includes accommodation, daily breakfast, and guided local transfers.",
      },
    ],
    commonInquiries: [
      "What are your check-in and check-out times?",
      "What is your cancellation and refund policy?",
      "Are breakfast, Wi-Fi, or parking included?",
      "What facilities and accessibility options are available on-site?",
    ],
    relevantUseCases: [
      { title: "Customer Support", slug: "customer-support" },
      { title: "Sales Assistance", slug: "sales-assistance" },
      { title: "Customer Success", slug: "customer-success" },
    ],
    outcomes: [],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    shortDesc: "Property listings, brochures, and project documentation.",
    badge: "By Industry • Real Estate",
    heroTitle: "Instant answers for property listings, brochures, and project specs",
    heroSubtitle: "Upload property brochures, floor plan PDFs, and project pages so buyers and tenants can get accurate details anytime.",
    challenges: [
      { title: "Information-Heavy Brochures", desc: "Buyers and renters have specific questions about floor plans, amenities, and project timelines." },
      { title: "Slow Lead Follow-Up", desc: "Prospects move on when simple questions about availability or specs go unanswered." },
      { title: "Multiple Active Projects", desc: "Teams manage dozens of property pages and PDF brochures across developments." },
    ],
    capabilities: [
      { title: "Brochure & Listing Ingestion", desc: "Connect property listing URLs and upload project brochures and spec sheets as PDFs." },
      { title: "Project-Specific Agents", desc: "Configure dedicated AI agents and prompts for different developments or portfolios." },
      { title: "Playground Verification", desc: "Test property Q&A in the AI Playground to verify accurate answers before launch." },
      { title: "Inbox & Visitor Context", desc: "Review buyer inquiries with AI summaries and visitor location in the team Inbox." },
    ],
    workflows: [
      {
        title: "Floor Plan & Amenity Specs",
        customerQuery: "Do the 2-bedroom units include a balcony and covered parking?",
        aiResponse: "According to the project brochure, all 2-bedroom residences include a private balcony and one assigned covered parking space.",
      },
      {
        title: "Project Timeline Inquiry",
        customerQuery: "Where can I view the payment schedule for Phase 2?",
        aiResponse: "The Phase 2 payment milestones are outlined in the buyer information PDF. I can summarize the stages or connect you with our team.",
      },
    ],
    commonInquiries: [
      "What floor plans and square footage options are available?",
      "What amenities are included in the building or community?",
      "Where is the property located and what transit is nearby?",
      "How do I schedule a property viewing or request a brochure?",
    ],
    relevantUseCases: [
      { title: "Sales Assistance", slug: "sales-assistance" },
      { title: "Customer Support", slug: "customer-support" },
      { title: "Customer Success", slug: "customer-success" },
    ],
    outcomes: [],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    shortDesc: "Good administrative use cases, with greater privacy and compliance requirements.",
    badge: "By Industry • Healthcare",
    heroTitle: "Administrative AI support for healthcare organizations",
    heroSubtitle: "Help patients and visitors navigate clinic hours, appointment preparation, insurance guides, and administrative policies while keeping strict privacy and compliance boundaries in mind.",
    challenges: [
      { title: "High Administrative Call Volume", desc: "Staff spend hours answering routine questions about clinic hours, locations, and intake forms." },
      { title: "Strict Privacy & Compliance Needs", desc: "Healthcare teams must carefully govern what data is collected and avoid handling protected health information inappropriately." },
      { title: "Complex Policy & Prep Docs", desc: "Patients struggle to find clear preparation instructions and billing policies across portals." },
    ],
    capabilities: [
      { title: "Administrative Knowledge Grounding", desc: "Connect public clinic pages, FAQs, and administrative PDFs for non-clinical guidance." },
      { title: "System Prompt Guardrails", desc: "Configure clear system instructions to keep the agent focused on administrative info and direct medical questions to care staff." },
      { title: "Flexible Model Selection", desc: "Choose from supported AI model providers and configure embedding settings for your deployment." },
      { title: "Pre-Launch Playground Review", desc: "Test responses in the AI Playground before embedding on public informational pages." },
    ],
    workflows: [
      {
        title: "Clinic Hours & Location",
        customerQuery: "What are your weekend hours and where do patients park?",
        aiResponse: "Based on our visitor guide, the outpatient clinic is open Saturday from 8:00 AM to 2:00 PM, with patient parking available in Lot B.",
      },
      {
        title: "Administrative Intake Guidance",
        customerQuery: "What documents should I bring to my first visit?",
        aiResponse: "Please bring a photo ID, your insurance card, and any completed intake forms listed on our New Patient Information page. For medical questions, please contact your care team directly.",
      },
    ],
    commonInquiries: [
      "What are the clinic hours and address?",
      "Which insurance plans are listed in your billing guide?",
      "Where can I download new patient administrative forms?",
      "How do I contact the front desk to reschedule an appointment?",
    ],
    relevantUseCases: [
      { title: "Customer Support", slug: "customer-support" },
      { title: "Customer Success", slug: "customer-success" },
      { title: "Technical Support", slug: "technical-support" },
    ],
    outcomes: [],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    shortDesc:
      "Product specifications, technical manuals, distributor support, and troubleshooting guides.",
    badge: "By Industry • Manufacturing",
    heroTitle: "Connect Your Products with Intelligent AI Support",
    heroSubtitle:
      "Help customers, distributors, and service teams find product information, understand technical documentation, and get answers to their questions through AI-powered support agents. Turn your manufacturing knowledge into better customer experiences.",
    challenges: [
      {
        title: "Dense Technical Manuals",
        desc: "Customers and service teams spend too much time searching across product manuals, installation guides, and spec sheets.",
      },
      {
        title: "Distributor Enablement Gaps",
        desc: "Distributors need fast access to accurate product specifications, capabilities, and company documentation.",
      },
      {
        title: "Repetitive Support & Troubleshooting",
        desc: "Support teams repeatedly answer common product, service, and documented troubleshooting questions.",
      },
    ],
    capabilities: [
      {
        title: "Product Information",
        desc: "Help customers explore product specifications, features, and technical details.",
      },
      {
        title: "Technical Documentation",
        desc: "Make product manuals, installation guides, and technical documents easy to access.",
      },
      {
        title: "Customer Support",
        desc: "Provide instant answers to common product and service-related questions.",
      },
      {
        title: "Troubleshooting Assistance",
        desc: "Guide customers through documented troubleshooting steps and technical support resources.",
      },
      {
        title: "Distributor Support",
        desc: "Give distributors quick access to product information, specifications, and company knowledge.",
      },
      {
        title: "Sales Assistance",
        desc: "Help potential customers discover suitable products and understand their capabilities.",
      },
    ],
    workflows: [
      {
        title: "Product Specifications & Technical Docs",
        customerQuery:
          "Where can I find the installation requirements and operating temperature range for Series 400?",
        aiResponse:
          "According to the Series 400 installation manual, the operating temperature range is -10°C to 50°C and requires a standard 24V DC power supply.",
      },
      {
        title: "Distributor & Troubleshooting Guidance",
        customerQuery:
          "What are the documented troubleshooting steps if the status indicator blinks amber?",
        aiResponse:
          "Per the Series 400 troubleshooting guide, a blinking amber indicator points to a loose sensor connection. Inspect terminal J2 and verify continuity before restarting the unit.",
      },
    ],
    commonInquiries: [
      "Where can I download the product manual and installation guide?",
      "What are the technical specifications and dimensions for this model?",
      "How do distributors check product compatibility and capabilities?",
      "What troubleshooting steps are listed for common fault codes?",
    ],
    relevantUseCases: [
      { title: "Technical Support", slug: "technical-support" },
      { title: "Customer Support", slug: "customer-support" },
      { title: "Sales Assistance", slug: "sales-assistance" },
    ],
    outcomes: [],
  },
];
