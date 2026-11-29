export const flagship = {
  hero: <>Architecture for<br/><em>a changing</em><br/>digital world.</>,
  label: "CLOUD · IDENTITY · DIGITAL WORKPLACE · RESEARCH",
  lead: "I lead enterprise cloud and digital workplace architecture, bringing Azure, Microsoft 365, identity, endpoint security and hybrid platforms together around secure, dependable experiences.",
  stats: [
    { value: "20+", label: "Years in IT and technology leadership", note: "Career experience" },
    { value: "15K", label: "Users in an enterprise workplace environment", note: "Operating scale" },
    { value: "4", label: "Connected architecture disciplines", note: "Cloud · identity · workplace · research" },
  ],
  capabilities: [
    { number: "01", title: "Cloud & hybrid architecture", detail: "Shape secure, resilient platforms across Azure, on-premises infrastructure and connected cloud environments.", tags: ["Azure", "Hybrid cloud", "Governance"] },
    { number: "02", title: "Modern digital workplace", detail: "Connect collaboration, messaging, endpoint experience and information protection into a coherent operating model.", tags: ["Microsoft 365", "Exchange", "Teams"] },
    { number: "03", title: "Identity & security", detail: "Make identity, access, device trust and security policy foundational parts of enterprise architecture.", tags: ["Identity", "Zero Trust", "Cloud security"] },
    { number: "04", title: "Endpoint management", detail: "Design manageable device and application experiences for corporate and personally owned endpoints.", tags: ["Intune", "MAM", "Compliance"] },
    { number: "05", title: "Infrastructure as code", detail: "Use repeatable automation and version-controlled infrastructure practices to improve consistency and change control.", tags: ["Terraform", "Azure DevOps", "GitHub"] },
    { number: "06", title: "Container platforms", detail: "Bring together container registries, Kubernetes operations and deployment workflows for modern application platforms.", tags: ["AKS", "Kubernetes", "ACR"] },
  ],
  platforms: ["Microsoft Azure", "Microsoft 365", "Exchange Online", "Microsoft Entra", "Microsoft Intune", "Terraform", "Azure DevOps", "GitHub", "AKS / Kubernetes", "Hybrid cloud"],
  approach: [
    { step: "01", title: "Understand the environment", detail: "Start with business priorities, existing platforms, user journeys, risk posture and operational constraints." },
    { step: "02", title: "Shape the architecture", detail: "Translate needs into target-state principles, service boundaries, identity patterns and a practical transition path." },
    { step: "03", title: "Build security in", detail: "Bring access controls, governance, policy design, resilience and recoverability into the architecture from the start." },
    { step: "04", title: "Operate and improve", detail: "Use automation, service health, adoption signals and feedback to refine the environment over time." },
  ],
};

export const principles = [
  { title: "Begin with people", text: "Understand the moments, needs and friction points behind every platform decision.", detail: "Adoption is part of architecture. The best platform is one that is secure and genuinely usable." },
  { title: "Make trust foundational", text: "Shape identity, access and information protection into the architecture from the start.", detail: "Security should be designed into identity, devices, data and operations—not bolted on at the end." },
  { title: "Design for what changes", text: "Prefer clear, adaptable patterns that can evolve with policy, technology and the organization.", detail: "Build for maintainability, modular change and the next operating requirement." },
  { title: "Automate the repeatable", text: "Use documented patterns and infrastructure as code to make delivery consistent and reviewable.", detail: "Automation creates a stronger foundation for controlled change and reliable operations." },
];

export const destinations = [
  {
    slug: "identity", nav: "Identity", symbol: "◈", number: "02", title: "Identity & Zero Trust Architect", short: "Identity-first security and access built around people, context and risk.",
    label: "IDENTITY · ACCESS · ZERO TRUST", hero: <>Trust, shaped<br/>around <em>identity.</em></>,
    lead: "A practical architecture perspective on identity-led security, access governance and Zero Trust foundations for work without fixed boundaries.",
    sectionTitle: "Access with context.", sectionLead: "Security becomes more durable when identity, device health, data sensitivity and the user’s situation inform access together.",
    focus: [
      { title: "Identity as the control plane", text: "Connect people, workloads and devices to a consistent identity foundation with clear lifecycle ownership." },
      { title: "Conditional access", text: "Use sign-in risk, device state, location and application context to shape proportionate access decisions." },
      { title: "Governance & recovery", text: "Make privileged access, review cycles, emergency access and recovery practical to operate." },
    ],
    capabilities: [
      { number: "01", title: "Identity lifecycle", detail: "Define how identities are created, changed, reviewed and retired, with ownership across workforce and non-human identities.", tags: ["Joiner / mover / leaver", "Directory", "Lifecycle"] },
      { number: "02", title: "Authentication & access", detail: "Build stronger sign-in experiences and apply access policy according to user, device, application and risk context.", tags: ["MFA", "Conditional Access", "Passwordless"] },
      { number: "03", title: "Privileged access", detail: "Reduce standing privilege through role clarity, time-bound elevation, approval paths and monitored emergency accounts.", tags: ["PIM", "Least privilege", "Break glass"] },
      { number: "04", title: "Governance & assurance", detail: "Make access reviews, exception handling, auditability and policy ownership part of normal operations.", tags: ["Access reviews", "Governance", "Audit"] },
    ],
    platforms: ["Microsoft Entra ID", "Conditional Access", "Privileged Identity Management", "MFA", "Identity governance", "Hybrid identity"],
    approach: [
      { step: "01", title: "Map identities and trust boundaries", detail: "Inventory workforce, administrator, guest, workload and device identities; identify ownership and dependencies." },
      { step: "02", title: "Establish the policy foundation", detail: "Define authentication strength, device requirements, risk signals, role boundaries and emergency access." },
      { step: "03", title: "Roll out in controlled stages", detail: "Use report-only evaluation, pilot groups, clear exceptions and a tested recovery path before broad enforcement." },
      { step: "04", title: "Measure and govern", detail: "Review privileged access, policy outcomes, sign-in friction, exceptions and lifecycle hygiene on a recurring cadence." },
    ],
    tags: ["Identity lifecycle", "Conditional access", "Privileged access", "Governance", "MFA", "Hybrid identity"],
    aside: "An identity-first point of view, grounded in clear operating patterns.",
    patterns: [
      { title: "Adaptive access foundation", context: "Illustrative design pattern · A distributed organization aligning access decisions to user and device context.", points: ["Establish strong authentication and well-defined identity populations.", "Stage access policies with report-only evaluation and accountable exception ownership.", "Measure sign-in friction, risky access and support impact before broad enforcement."] },
      { title: "Privileged access pathways", context: "Illustrative design pattern · A team reducing standing privilege across cloud administration.", points: ["Separate daily productivity accounts from elevated administrative identities.", "Use time-bound elevation, approval paths and monitored emergency access.", "Review roles, service principals and operational ownership on a regular cadence."] },
    ],
  },
  {
    slug: "microsoft-365", nav: "Microsoft 365", symbol: "▤", number: "03", title: "Microsoft 365 Architect", short: "A connected workplace across collaboration, messaging and information governance.",
    label: "MICROSOFT 365 · COLLABORATION · GOVERNANCE", hero: <>A workplace<br/>that works <em>together.</em></>,
    lead: "Enterprise Microsoft 365 architecture that connects collaboration, messaging, identity, security and information governance into one understandable workplace.",
    sectionTitle: "One workplace. Clear choices.", sectionLead: "A coherent Microsoft 365 environment balances how people collaborate with how information is protected, governed and retained.",
    focus: [
      { title: "Collaboration foundations", text: "Set clear patterns for Teams, SharePoint and OneDrive that help people choose the right space for their work." },
      { title: "Messaging & meetings", text: "Treat communication as an end-to-end experience, from service readiness through adoption and support." },
      { title: "Information governance", text: "Bring lifecycle, retention, sensitivity and discovery considerations into everyday collaboration design." },
    ],
    capabilities: [
      { number: "01", title: "Collaboration architecture", detail: "Create usable workspace patterns across Teams, SharePoint and OneDrive, with ownership and lifecycle controls.", tags: ["Teams", "SharePoint", "OneDrive"] },
      { number: "02", title: "Messaging & service operations", detail: "Design reliable messaging and meeting services, with attention to service configuration, availability and support.", tags: ["Exchange Online", "Mail flow", "Meetings"] },
      { number: "03", title: "Information protection", detail: "Align sensitivity, retention, access and sharing controls with the way information is created and used.", tags: ["Purview", "Sensitivity", "Retention"] },
      { number: "04", title: "Workplace governance", detail: "Set practical standards for provisioning, guest access, naming, ownership, lifecycle and operational review.", tags: ["Governance", "Lifecycle", "Adoption"] },
    ],
    platforms: ["Microsoft Teams", "SharePoint Online", "OneDrive", "Exchange Online", "Microsoft Purview", "Microsoft 365 Apps", "Entra ID"],
    approach: [
      { step: "01", title: "Understand work patterns", detail: "Identify how teams collaborate, communicate, share files and work with internal or external partners." },
      { step: "02", title: "Define workspace standards", detail: "Set clear defaults for provisioning, ownership, naming, guest access, lifecycle and support." },
      { step: "03", title: "Protect information in context", detail: "Align sensitivity, retention, sharing and discovery to information risk and business needs." },
      { step: "04", title: "Enable adoption and operations", detail: "Provide guidance, service ownership, operational measures and a feedback loop for ongoing improvement." },
    ],
    tags: ["Teams", "SharePoint", "OneDrive", "Exchange", "Purview", "Governance", "Messaging"],
    aside: "Designed for clarity across the tools people use every day.",
    patterns: [
      { title: "Collaboration workspace model", context: "Illustrative design pattern · A multi-team environment looking for consistent, well-governed collaboration spaces.", points: ["Map common collaboration needs to supported workspace types and owners.", "Define naming, lifecycle, guest access and sensitivity defaults in plain language.", "Provide a lightweight request and review process with adoption guidance."] },
      { title: "Information lifecycle alignment", context: "Illustrative design pattern · A knowledge environment balancing findability with retention and protection.", points: ["Classify information by business context and handling needs.", "Align labels, retention and discovery processes with legal and records stakeholders.", "Test the user experience and administrative workflow before scaling policy."] },
    ],
  },
  {
    slug: "intune", nav: "Intune", symbol: "⌘", number: "04", title: "Microsoft Intune & Endpoint Management Architect", short: "Secure, supportable endpoint experiences across devices and work styles.",
    label: "ENDPOINTS · INTUNE · DEVICE TRUST", hero: <>Every device,<br/>a better <em>workday.</em></>,
    lead: "Endpoint management designed around secure access, predictable operations and the experience of the person holding the device—across corporate and personally owned scenarios.",
    sectionTitle: "Secure. Supportable. Human.", sectionLead: "Endpoint strategy connects enrollment, configuration, application delivery, compliance and identity into one operating model.",
    focus: [
      { title: "Enrollment & ownership", text: "Create clear pathways for corporate, personally owned and shared device scenarios." },
      { title: "Configuration & compliance", text: "Build policy rings that balance security baselines, compatibility and a safe path to remediation." },
      { title: "Application experience", text: "Consider app delivery, update cadence and support journeys as part of endpoint design." },
    ],
    capabilities: [
      { number: "01", title: "Enrollment & provisioning", detail: "Make onboarding predictable through clear enrollment paths for corporate, BYOD and shared-device use cases.", tags: ["Windows", "iOS", "Android"] },
      { number: "02", title: "Configuration & compliance", detail: "Use policy rings, baselines and compliance actions that balance security, compatibility and supportability.", tags: ["Configuration", "Compliance", "Baselines"] },
      { number: "03", title: "Application protection", detail: "Apply app configuration and app protection controls to support secure access to organizational data.", tags: ["MAM", "App protection", "App configuration"] },
      { number: "04", title: "Endpoint security operations", detail: "Coordinate device posture, endpoint controls, remediation and identity policy as one operating experience.", tags: ["Endpoint security", "Remediation", "Device trust"] },
    ],
    platforms: ["Microsoft Intune", "Intune MAM", "Windows Autopilot", "iOS / Android management", "Endpoint security", "Entra Conditional Access"],
    approach: [
      { step: "01", title: "Segment device scenarios", detail: "Separate corporate-owned, personally owned, shared and frontline requirements before selecting controls." },
      { step: "02", title: "Create policy layers", detail: "Establish baseline, role-specific and exception policies with clear ownership and change control." },
      { step: "03", title: "Pilot and validate", detail: "Test representative devices and applications, including enrollment, compliance, access and recovery paths." },
      { step: "04", title: "Operate the lifecycle", detail: "Track compliance, application health, update readiness, support trends and device retirement." },
    ],
    tags: ["Intune", "Endpoint security", "Compliance", "App lifecycle", "Autopilot", "MAM"],
    aside: "Device posture should help people work securely with less friction.",
    patterns: [
      { title: "Modern device onboarding", context: "Illustrative design pattern · A mixed-device estate establishing a repeatable onboarding experience.", points: ["Document enrollment routes by platform, ownership and user type.", "Use staged configuration and compliance rings with explicit rollback criteria.", "Connect device readiness to identity policies and practical support steps."] },
      { title: "Endpoint policy modernization", context: "Illustrative design pattern · A team consolidating overlapping configuration and security policies.", points: ["Inventory existing policies and identify conflicts before migration.", "Group controls into baseline, role-specific and exception layers.", "Validate with representative devices and communicate changes before enforcement."] },
    ],
  },
  {
    slug: "research", nav: "Research", symbol: "✳", number: "05", title: "Academic Research Portfolio", short: "Exploring materials, memory and intelligent computation at their intersections.",
    label: "MATERIALS · COMPUTATION · MEASUREMENT", hero: <>Materials for<br/>a more <em>intelligent</em><br/>future.</>,
    lead: "A research portfolio connecting ferroelectric materials and neuromorphic computing with AI/ML, MXenes and optically stimulated luminescence.",
    sectionTitle: "Questions across fields.", sectionLead: "The research theme connects material properties, device concepts, data and measurement—while keeping literature evidence distinct from work still under investigation.",
    researchProfile: {
      status: "PhD research · in progress",
      institution: "Shiv Nadar University Chennai",
      title: "Investigations on the Possibilities of Ferroelectric Materials in Neuromorphic Computing",
      note: "Research interests and study directions are presented here as an active academic programme, not as completed experimental findings or publications."
    },
    focus: [
      { title: "Ferroelectric materials", text: "Study material behaviour and polarization phenomena as foundations for emerging electronic and memory concepts." },
      { title: "Neuromorphic computing", text: "Explore computational approaches inspired by neural systems, including the role material properties may play in device behaviour." },
      { title: "AI/ML, MXenes & OSL", text: "Connect data-driven methods, two-dimensional materials and optically stimulated luminescence measurement as complementary research directions." },
    ],
    capabilities: [
      { number: "01", title: "Ferroelectric materials", detail: "Investigate polarization-related material behaviour and its relevance to memory, switching and emerging device concepts.", tags: ["Polarization", "Memory", "Materials"] },
      { number: "02", title: "Neuromorphic systems", detail: "Examine how material properties and device behaviour may support computation inspired by neural processes.", tags: ["Synaptic behaviour", "Devices", "Computing"] },
      { number: "03", title: "AI/ML for materials", detail: "Explore data preparation, feature selection and model evaluation as tools for organizing and interpreting materials data.", tags: ["Data quality", "Modelling", "Evaluation"] },
      { number: "04", title: "MXenes & OSL", detail: "Develop a connected view of two-dimensional materials and luminescence measurement, with careful attention to provenance and experimental context.", tags: ["MXenes", "OSL", "Measurement"] },
    ],
    platforms: ["Ferroelectric materials", "Neuromorphic computing", "AI/ML in materials engineering", "MXenes", "Optically stimulated luminescence", "Materials characterization"],
    approach: [
      { step: "01", title: "Frame the scientific question", detail: "Define the material system, device concept, measurement and hypothesis before choosing an analysis method." },
      { step: "02", title: "Build an evidence base", detail: "Capture literature, data provenance, experimental conditions and terminology in a traceable structure." },
      { step: "03", title: "Analyse with appropriate methods", detail: "Use computational or statistical methods that fit the dataset size, material context and scientific question." },
      { step: "04", title: "Report uncertainty and limits", detail: "Separate established literature findings, observed data, interpretation and open hypotheses." },
    ],
    tags: ["Ferroelectrics", "Neuromorphic", "AI/ML", "MXenes", "OSL", "Materials engineering"],
    aside: "Topics and questions are active research interests; specific results and publications will be added when verified.",
    patterns: [
      { title: "Materials-to-device research map", context: "Research framing · An organizing lens for connecting candidate materials to computational concepts.", points: ["Describe material properties and measurement conditions with clear provenance.", "Separate reported literature findings from new hypotheses and interpretations.", "Map potential device behaviours to evidence and open research questions."] },
      { title: "Data-informed research workflow", context: "Research framing · A reproducible path for applying AI/ML to materials or luminescence datasets.", points: ["Document data origin, preprocessing and experimental context.", "Select evaluation methods that reflect dataset size and scientific question.", "Report limitations, uncertainty and reproducibility alongside results."] },
    ],
  },
];
