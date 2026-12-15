export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Who We Serve", href: "#who-we-serve" },
  { label: "Contact", href: "#contact" },
] as const;

export const PROBLEM_STATS = [
  {
    value: 4,
    prefix: "3–",
    suffix: " Screens",
    label: "Effective Human Attention Limit",
    context:
      "Typical maximum number of live video feeds a human operator can monitor effectively at once.",
  },
  {
    value: 20,
    prefix: "",
    suffix: " Min",
    label: "Continuous Monitoring Threshold",
    context:
      "Duration of continuous screen monitoring after which visual attention and detection accuracy can decline.",
  },
] as const;

export const PROBLEM_CARDS = [
  {
    id: "attention",
    title: "Limited Human Attention",
    description:
      "Human operators can effectively monitor only 3–4 screens at once. Important events can easily go unnoticed when multiple camera feeds demand attention.",
    metric: "3–4 feeds max",
  },
  {
    id: "fatigue",
    title: "Fatigue and Reduced Accuracy",
    description:
      "Continuous monitoring causes fatigue, reducing attention and making it harder to identify critical events consistently.",
    metric: "Attention drops over time",
  },
  {
    id: "volume",
    title: "Overwhelming Video Data",
    description:
      "Large volumes of recorded footage make manual searching and incident investigation time-consuming and inefficient.",
    metric: "Hours of unindexed video",
  },
] as const;

export const INTRO_CAPABILITIES = [
  {
    id: "detection",
    title: "Real-Time AI Detection",
    description:
      "Cameras analyze video feeds to identify people, objects, and suspicious activities.",
  },
  {
    id: "recognition",
    title: "Intelligent Recognition and Tracking",
    description:
      "Automatically logs recognized individuals, tracks movement, and organizes important security events.",
  },
  {
    id: "conversational",
    title: "Conversational Security",
    description:
      "Interact with the surveillance system through a mobile chat interface to retrieve information, summaries, and relevant video clips.",
  },
] as const;

export const SERVICES_FEATURES = [
  {
    id: "threat-detection",
    title: "Real-Time Threat Detection",
    description:
      "Continuously analyzes camera feeds to identify people, objects, and potentially suspicious activities as they happen.",
    tag: "Live Analysis",
  },
  {
    id: "face-recognition",
    title: "Face Recognition",
    description:
      "Identifies and logs known individuals, helping security teams retrieve relevant information and recognize important events.",
    tag: "Identity Log",
  },
  {
    id: "object-detection",
    title: "Object Detection",
    description:
      "Recognizes relevant objects within video footage to support smarter surveillance and security monitoring.",
    tag: "Scene Awareness",
  },
  {
    id: "event-tracking",
    title: "Intelligent Event Tracking",
    description:
      "Automatically organizes detected events with timestamps and movement information, making investigations and reviews easier.",
    tag: "Timeline Index",
  },
  {
    id: "ai-chat",
    title: "AI Chat & Smart Search",
    description:
      "Ask questions through the CamAI mobile application, such as 'What happened today?' and receive relevant information without manually searching through hours of recordings.",
    tag: "Natural Language",
  },
  {
    id: "alerts",
    title: "Real-Time Alerts & Notifications",
    description:
      "Receive notifications about suspicious activities and important security events so teams can respond more quickly.",
    tag: "Instant Notice",
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    step: "01",
    code: "CAPTURE",
    title: "STEP 01 — CAPTURE",
    description:
      "AI-powered cameras capture and analyze video feeds continuously, identifying people, objects, and relevant activities.",
  },
  {
    step: "02",
    code: "PROCESS & STORE",
    title: "STEP 02 — PROCESS & STORE",
    description:
      "Detected events are processed, labeled, and stored in a secure database for organized access and future review.",
  },
  {
    step: "03",
    code: "INTERACT",
    title: "STEP 03 — INTERACT",
    description:
      "Users interact with the system through the CamAI mobile application, asking questions and requesting event summaries, clips, and person matches.",
  },
  {
    step: "04",
    code: "ALERT & REVIEW",
    title: "STEP 04 — ALERT & REVIEW",
    description:
      "Receive notifications about important events and access organized logs to support security monitoring and investigations.",
  },
] as const;

export const WHO_WE_SERVE = [
  {
    id: "government",
    title: "Government & Law Enforcement",
    description:
      "Supporting security monitoring and incident review across public environments and government facilities.",
    focusPoints: [
      "Public plaza & perimeter awareness",
      "Structured incident review logs",
      "Multi-zone camera oversight",
    ],
  },
  {
    id: "security",
    title: "Private Security Agencies",
    description:
      "Helping security teams manage multiple surveillance feeds, identify important events, and improve monitoring efficiency.",
    focusPoints: [
      "Reduced operator screen fatigue",
      "Faster event verification",
      "Mobile-ready team alerts",
    ],
  },
  {
    id: "institutions",
    title: "Institutions & Businesses",
    description:
      "Providing intelligent surveillance capabilities for banks, hotels, universities, commercial buildings, and other facilities.",
    focusPoints: [
      "Banks, hotels & campuses",
      "Entry & visitor movement logs",
      "Quick natural-language search",
    ],
  },
] as const;

export const WHY_CAMAI = [
  {
    id: "smarter",
    title: "Smarter Monitoring",
    description:
      "AI assists in analyzing video feeds rather than relying entirely on manual observation.",
  },
  {
    id: "faster",
    title: "Faster Information Retrieval",
    description:
      "Find relevant security events without manually reviewing extensive footage.",
  },
  {
    id: "awareness",
    title: "Improved Awareness",
    description:
      "Receive organized information and notifications about important events.",
  },
  {
    id: "accessible",
    title: "Accessible Technology",
    description:
      "Interact with surveillance through an intuitive mobile application.",
  },
] as const;

export const CONTACT_INFO = {
  phoneDisplay: "+250 791 801 043",
  phoneHref: "tel:+250791801043",
  email: "igirimpuhwenoah68@gmail.com",
  emailHref:
    "mailto:igirimpuhwenoah68@gmail.com?subject=CamAI%20Demo%20%26%20Partnership%20Inquiry",
  location: "Kigali City, Rwanda",
} as const;
