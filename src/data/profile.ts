/**
 * Who I am, in the words each experience uses.
 * Short versions for headers, longer ones for About sections.
 */
export interface Profile {
  /** First line under my name on the landing page */
  roles: { primary: string; secondary: string; company: string };
  /** One-sentence story under the tagline */
  landingIntro: string;
  /** Professional summary for the Classic CV */
  cvSummary: string;
  /** Fuller About text for the Console dashboard */
  about: string;
  /** One-line subtitle for the Console dashboard */
  dashboardSubtitle: string;
}

export const profile: Profile = {
  roles: {
    primary: "Cloud Solutions Architect",
    secondary: "Data Analyst",
    company: "CCI Global",
  },
  landingIntro:
    "I trained to engineer the control systems behind power grids. Now I design, automate and secure the systems that run in the cloud, from Nairobi.",
  cvSummary:
    "I build, automate and secure cloud infrastructure, and I turn complex data into clear decisions. I have worked across AWS cloud engineering, DevOps, full-stack development and data analysis, cutting deployment errors, manual effort and cost for clients. I hold AWS Certified Solutions Architect - Professional and I build open-source security guardrails for teams adopting AI agents.",
  about:
    "I build, automate and secure cloud infrastructure, and I turn complex data into clear decisions. I have worked across AWS cloud engineering, DevOps, full-stack development and data analysis, cutting deployment errors, manual effort and cost for clients. Today I am a Data Analyst at CCI Global, and outside work I build security guardrails for teams adopting AI agents on AWS. I care about secure, well-documented systems and the trade-offs between innovation, cost and risk.",
  dashboardSubtitle: "Cloud Solutions Architect · Data Analyst at CCI Global · 2x AWS Certified",
};
