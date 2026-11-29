export const flagship = {
  hero: <>Architecture for<br/><em>a changing</em><br/>digital world.</>,
  label: "ENTERPRISE CLOUD & DIGITAL WORKPLACE ARCHITECT",
  lead: "A thoughtful approach to cloud, identity and the modern workplace—bringing secure technology closer to the people who rely on it.",
};

export const principles = [
  { title: "Begin with people", text: "Understand the moments, needs and friction points behind every platform decision." },
  { title: "Make trust foundational", text: "Shape identity, access and information protection into the architecture from the start." },
  { title: "Design for what changes", text: "Prefer clear, adaptable patterns that can evolve with policy, technology and the organization." },
];

export const destinations = [
  {
    slug: "identity", nav: "Identity", symbol: "◈", number: "02", title: "Identity & Zero Trust Architect", short: "Identity-first security and access built around people, context and risk.",
    label: "IDENTITY & ZERO TRUST ARCHITECT", hero: <>Trust, shaped<br/>around <em>identity.</em></>,
    lead: "A clear perspective on identity-led security, access governance and Zero Trust foundations for a world without fixed boundaries.",
    sectionTitle: "Access with context.", sectionLead: "Security becomes more durable when identity, device health, data sensitivity and the user’s situation inform access together.",
    focus: [
      { title: "Identity as the control plane", text: "Connect people, workloads and devices to a consistent identity foundation with clear lifecycle ownership." },
      { title: "Conditional access", text: "Use sign-in risk, device state, location and application context to shape proportionate access decisions." },
      { title: "Governance & recovery", text: "Make privileged access, review cycles, break-glass paths and recovery practical to operate." },
    ], tags: ["Identity lifecycle", "Conditional access", "Privileged access", "Governance"], aside: "An identity-first point of view, grounded in clear operating patterns.",
    patterns: [
      { title: "Adaptive access foundation", context: "Illustrative scenario · A distributed organization aligning access decisions to user and device context.", points: ["Establish strong authentication and well-defined identity populations.", "Stage access policies with report-only evaluation and exception ownership.", "Measure sign-in friction, risky access and support impact before broad enforcement."] },
      { title: "Privileged access pathways", context: "Illustrative scenario · A team reducing standing privilege across cloud administration.", points: ["Separate daily productivity accounts from elevated administrative identities.", "Use time-bound elevation, approval paths and monitored emergency access.", "Review roles, service principals and operational ownership on a regular cadence."] },
    ],
  },
  {
    slug: "microsoft-365", nav: "Microsoft 365", symbol: "▤", number: "03", title: "Microsoft 365 Architect", short: "A connected workplace across collaboration, messaging and information governance.",
    label: "MICROSOFT 365 ARCHITECT", hero: <>A workplace<br/>that works <em>together.</em></>,
    lead: "Thoughtful Microsoft 365 architecture that brings collaboration, communication, governance and user experience into focus.",
    sectionTitle: "One workplace. Clear choices.", sectionLead: "A coherent Microsoft 365 environment balances how people collaborate with how information is protected, governed and retained.",
    focus: [
      { title: "Collaboration foundations", text: "Set clear patterns for Teams, SharePoint and OneDrive that help people choose the right space for their work." },
      { title: "Messaging & meetings", text: "Treat communication as an end-to-end experience, from service readiness through adoption and support." },
      { title: "Information governance", text: "Bring lifecycle, retention, sensitivity and discovery considerations into everyday collaboration design." },
    ], tags: ["Teams", "SharePoint", "OneDrive", "Messaging", "Governance"], aside: "Designed for clarity across the tools people use every day.",
    patterns: [
      { title: "Collaboration workspace model", context: "Illustrative scenario · A multi-team environment looking for consistent, well-governed collaboration spaces.", points: ["Map common collaboration needs to supported workspace types and owners.", "Define naming, lifecycle, guest access and sensitivity defaults in plain language.", "Provide a lightweight request and review process with adoption guidance."] },
      { title: "Information lifecycle alignment", context: "Illustrative scenario · A knowledge environment balancing findability with retention and protection.", points: ["Classify information by business context and handling needs.", "Align labels, retention and discovery processes with legal and records stakeholders.", "Test the user experience and administrative workflow before scaling policy."] },
    ],
  },
  {
    slug: "intune", nav: "Intune", symbol: "⌘", number: "04", title: "Microsoft Intune & Endpoint Management Architect", short: "Secure, supportable endpoint experiences across devices and work styles.",
    label: "MICROSOFT INTUNE & ENDPOINT MANAGEMENT ARCHITECT", hero: <>Every device,<br/>a better <em>workday.</em></>,
    lead: "Endpoint management designed around secure access, predictable operations and the experience of the person holding the device.",
    sectionTitle: "Secure. Supportable. Human.", sectionLead: "Endpoint strategy connects enrollment, configuration, application delivery, compliance and identity into one operating model.",
    focus: [
      { title: "Enrollment & ownership", text: "Create clear pathways for corporate, personally owned and shared device scenarios." },
      { title: "Configuration & compliance", text: "Build policy rings that balance security baselines, compatibility and a safe path to remediation." },
      { title: "Application experience", text: "Consider app delivery, update cadence and support journeys as part of endpoint design." },
    ], tags: ["Intune", "Endpoint security", "Compliance", "App lifecycle", "Autopilot"], aside: "Device posture should help people work securely with less friction.",
    patterns: [
      { title: "Modern device onboarding", context: "Illustrative scenario · A mixed-device estate establishing a repeatable onboarding experience.", points: ["Document enrollment routes by platform, ownership and user type.", "Use staged configuration and compliance rings with explicit rollback criteria.", "Connect device readiness to identity policies and practical support steps."] },
      { title: "Endpoint policy modernization", context: "Illustrative scenario · A team consolidating overlapping configuration and security policies.", points: ["Inventory existing policies and identify conflicts before migration.", "Group controls into baseline, role-specific and exception layers.", "Validate with representative devices and communicate changes before enforcement."] },
    ],
  },
  {
    slug: "research", nav: "Research", symbol: "✳", number: "05", title: "Academic Research Portfolio", short: "Exploring materials, memory and intelligent computation at their intersections.",
    label: "MATERIALS · COMPUTATION · MEASUREMENT", hero: <>Materials for<br/>a more <em>intelligent</em><br/>future.</>,
    lead: "A research-facing portfolio spanning ferroelectric materials, neuromorphic computing, AI/ML, MXenes and optically stimulated luminescence.",
    sectionTitle: "Questions across fields.", sectionLead: "A connected view of materials and computation, bringing together the themes you identified for this research portfolio.",
    focus: [
      { title: "Ferroelectric materials", text: "Material behavior and polarization phenomena as a foundation for emerging electronic and memory concepts." },
      { title: "Neuromorphic computing", text: "Computational approaches inspired by neural systems, including the role of material properties in efficient devices." },
      { title: "AI/ML, MXenes & OSL", text: "A broad research landscape connecting data-driven methods, two-dimensional materials and luminescence measurement." },
    ], tags: ["Ferroelectrics", "Neuromorphic", "AI/ML", "MXenes", "OSL"], aside: "Topics presented here are research interests supplied for this portfolio; specific projects and publications await verification.",
    patterns: [
      { title: "Materials-to-device research map", context: "Research framing · An organizing lens for connecting candidate materials to computational concepts.", points: ["Describe material properties and measurement conditions with clear provenance.", "Separate reported literature findings from new hypotheses and interpretations.", "Map potential device behaviors to evidence and open research questions."] },
      { title: "Data-informed research workflow", context: "Research framing · A reproducible path for applying AI/ML to materials or luminescence datasets.", points: ["Document data origin, preprocessing and experimental context.", "Select evaluation methods that reflect dataset size and scientific question.", "Report limitations, uncertainty and reproducibility alongside results."] },
    ],
  },
];
