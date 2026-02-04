export type NewsPost = {
  title: string;
  date: string;
  category: string;
  summary: string;
  slug: string;
  content: string[];
};

export const newsPosts: NewsPost[] = [
  {
    title: "Credential Hygiene Checklist for 2024",
    date: "2024-09-08",
    category: "Security Ops",
    summary:
      "Practical steps to audit shared accounts, clean up secrets sprawl, and reduce authentication risk.",
    slug: "credential-hygiene-checklist-2024",
    content: [
      "Inventory privileged access, MFA coverage, and account ownership across teams.",
      "Rotate high-impact credentials and store them in a centralized secrets manager.",
      "Document deprovisioning workflows and validate alerts for anomalous logins."
    ]
  },
  {
    title: "Threat Intel Brief: Phishing Kits on the Rise",
    date: "2024-08-21",
    category: "Threat Intel",
    summary:
      "A quick scan of how commodity phishing kits are evolving and what defenders should monitor.",
    slug: "phishing-kits-on-the-rise",
    content: [
      "Track brand impersonation domains and look for infrastructure reuse across campaigns.",
      "Tune email gateways for image-based lures and QR code phishing attempts.",
      "Use takedown automation to reduce the window of exposure."
    ]
  },
  {
    title: "Zero Trust Snapshot: Quick Wins",
    date: "2024-07-30",
    category: "Defense Strategy",
    summary:
      "Small but high-impact improvements that align with zero trust goals.",
    slug: "zero-trust-quick-wins",
    content: [
      "Segment critical workloads and require device posture checks for privileged access.",
      "Move from static allowlists to risk-aware policies with continuous verification.",
      "Establish clear visibility dashboards for identity and endpoint coverage."
    ]
  }
];
