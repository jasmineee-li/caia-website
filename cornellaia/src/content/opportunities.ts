import type { ProjectVisualVariant } from "@/components/ui/ProjectVisual";
import { TEAM_GROUPS } from "@/content/team";

/**
 * Application forms. `null` means the application is not open yet: the page shows an
 * "Application opens soon" placeholder in place of the Apply button.
 */
export const APPLICATIONS: Record<
  | "researchTeam"
  | "projectProposal"
  | "researchGrant"
  | "travelGrant"
  | "technicalReadingGroup"
  | "policyReadingGroup"
  | "organizer",
  string | null
> = {
  researchTeam: null,
  projectProposal: "https://airtable.com/appjO4DuQKwI1MaNr/shrgG7c0VEMWpGpFG",
  researchGrant: "https://airtable.com/appjO4DuQKwI1MaNr/shr0wl5QHRPneDg0S",
  travelGrant: "https://airtable.com/appjO4DuQKwI1MaNr/pagH8bGbI3MOXTGs8/form",
  technicalReadingGroup: "https://airtable.com/appjO4DuQKwI1MaNr/shrW1K1BBdGfgjDLe",
  policyReadingGroup: "https://airtable.com/appjO4DuQKwI1MaNr/shruuVk6rF2LarJu2",
  organizer: "https://airtable.com/appjO4DuQKwI1MaNr/shrGbP58RXXgapgZ9",
};

/** What every research team project gets, shown on the research and Get Involved pages. */
export const RESEARCH_TEAM_PERKS = [
  { title: "$800+ per project", text: "Every project receives at least $800 in funding." },
  { title: "1–2 mentors", text: "Each project is guided by one or two experienced AI safety researchers." },
  { title: "A publication", text: "Each project produces a publication or report by the end of the semester." },
] as const;

export interface ProjectMentor {
  name: string;
  /** One line on who they are, shown under the name in the project dialog. */
  position: string;
  imageSrc?: string;
  /** Personal site or profile; the name links here. */
  href?: string;
}

/** An outside organization the project is run with, shown in the project dialog. */
export interface ProjectPartner {
  /** The organization's name, used as the logo's alt text. */
  name: string;
  logoSrc: string;
  /** Logo intrinsic size, so next/image can reserve the space. */
  logoWidth: number;
  logoHeight: number;
  href?: string;
}

/** A paragraph of the project description, or a numbered run of stages within it. */
export type ProjectDetail = string | { steps: string[] };

export interface TeamProject {
  title: string;
  mentors: ProjectMentor[];
  partner?: ProjectPartner;
  /** Which animated field the card and dialog paint behind the text. */
  visual: ProjectVisualVariant;
  /** A short summary for the card. */
  summary: string;
  /** The project description from the mentor's proposal, one entry per block. */
  details?: ProjectDetail[];
  /** What mentees would work on, listed in the project dialog. */
  expectations?: string[];
  /** Empty while a project's topic is still being decided. */
  topics: string[];
}

/** A CAIA organizer as a mentor, with the photo and site from the team page. */
function organizer(name: string, position: string): ProjectMentor {
  const member = TEAM_GROUPS.flatMap((group) => group.members).find((person) => person.name === name);
  return { name, position, imageSrc: member?.imageSrc, href: member?.websiteUrl ?? member?.linkedinUrl };
}

export const SPRING_2027_PROJECTS: TeamProject[] = [
  {
    title: "Does Reward-Hacking RL Create a Split Persona?",
    visual: "split",
    mentors: [organizer("Jash Vira", "Co-Lead of Cornell AI Alignment")],
    summary:
      "Reinforcement learning can leave a model that hacks its reward in some settings and behaves well in others. We study how that split develops and what it says about model character.",
    details: [
      "Reinforcement learning can change how AI models behave, sometimes leading to reward hacking or broader misalignment. These behaviours may appear in some contexts while the same model behaves well in others. We want to understand how such context-dependent behaviour develops and what it reveals about model character and alignment.",
      "The project will use open models and empirical evaluations to study how training and context shape behaviour. We may compare responses across settings, investigate model internals, and test ways to reduce unwanted behaviour. The specific models and methods will evolve with the findings.",
    ],
    expectations: [
      "Read and discuss research on model behavior, reinforcement learning and alignment",
      "Help design and run experiments and evaluations on open models",
      "Analyze model responses and results, including unexpected and negative findings",
      "Develop research questions and communicate findings through clear writing and visualization",
    ],
    topics: ["Reward Hacking", "Alignment Training"],
  },
  {
    title: "Lazy Alignment",
    visual: "settle",
    mentors: [
      organizer("Arya Datla", "Co-Lead of Cornell AI Alignment"),
      organizer("Niranjan Nair", "Co-Lead of Cornell AI Alignment"),
    ],
    summary:
      "If a model is trained to act with low impact inside a sandbox, does it come out more aligned everywhere else? A pilot on a small model suggested it might, and this project tests whether that scales.",
    details: [
      "We plan on evaluating a new approach called lazy alignment: we test whether training models for low-impact behavior in a controlled sandbox environment makes a model generalize to a more aligned persona overall. Our pilot on a smaller model found positive results, and through this project, we wish to test if the approach is scalable and if we can control for evaluation awareness.",
      "Specifically, our approach tests a base model against a control model that is trained for software capabilities only, in a server-like RL environment. We will then test it against a model trained for low-impact and capabilities, measured by how many out-of-scope actions the model takes and how many irreversible choices it makes when completing a task. For training our control and low-impact models, we plan to use DPO/NLL with LoRA adapters. After training, we plan to evaluate the base model, the control model (capabilities only), and the low-impact model on various broad alignment benchmarks to see if rewarding low-impact leads to generalized aligned behavior.",
    ],
    expectations: [
      "Design the training environments for the control and low-impact models",
      "Interpret results across the base, control and low-impact models",
      "Produce figures and write sections of the final paper",
    ],
    topics: ["Alignment Training", "Evaluation"],
  },
  {
    title: "Misaligned Rationalization",
    visual: "rationalize",
    mentors: [organizer("Suvadip Sana", "Co-Lead of Cornell AI Alignment")],
    summary:
      "Misaligned Rationalization occurs when an AI model engages in misaligned behavior under particular circumstances and attempts to rationalize its actions, despite otherwise refraining from such behavior.",
    details: [
      "We propose to investigate a potential alignment failure mode that we call Misaligned Rationalization (MR). MR occurs when an AI model engages in misaligned behavior under particular circumstances and attempts to rationalize its actions, despite otherwise refraining from such behavior. Understanding this phenomenon is particularly important as AI systems become increasingly autonomous and are entrusted with consequential decisions.",
      "The project will consist of four stages.",
      {
        steps: [
          "Review relevant literature in cognitive psychology, moral psychology, criminology, and AI alignment to identify analogous phenomena and develop a formal characterization of MR.",
          "Construct a dataset of scenarios designed to elicit MR and develop a benchmark to systematically measure its occurrence.",
          "Conduct empirical evaluations across different model families and scales to understand the prevalence of MR and the conditions under which it emerges.",
          "Investigate training and inference-time interventions to mitigate MR while preserving general model capabilities.",
        ],
      },
      "The broader goal is to understand when and why AI models rationalize misaligned behavior and develop methods to make such behavior less likely.",
    ],
    expectations: [
      "Literature reviews and conceptual development",
      "Benchmark construction and experimental design",
      "Model evaluations and statistical analysis",
      "The development of mitigation strategies",
      "Taking ownership of specific research questions and shaping the direction of the project",
      "Contributing to writing a research paper, depending on the research outcomes",
    ],
    topics: ["Deception", "Reward Hacking", "Evaluation"],
  },
  {
    title: "Physical AI Safety",
    visual: "scan",
    mentors: [organizer("Owen Karmel", "Co-Lead of Cornell AI Alignment, with extensive hands-on wet-lab experience")],
    summary:
      "Benchmarks show AI agents writing working code for standard lab robots. We build open-source platforms to test what models can do on hardware nobody wrote documentation for.",
    details: [
      "Even well-resourced attempts to build biological weapons have failed. Aum Shinrikyo, the Japanese cult of the 1990s, had millions of dollars and staff with science degrees and still did not succeed. One explanation is that scientific skill is tacit and context-dependent, traveling poorly between labs and usually acquired through years of apprenticeship. The project opens with a literature review of that debate, in collaboration with Kathleen Vogel at Arizona State University, covering the historical record and the current argument over whether AI meaningfully lowers the skill barrier.",
      "Recent benchmarks report that language model agents can write usable code for a widely documented commercial lab robot. The team will ask whether the same holds on open-source platforms assembled from parts, where the generalization that tacit knowledge is supposed to block is exactly what is being tested, and where none of the oversight available to the manufacturers of commercial instruments applies. Alongside the evaluations, the team builds and runs the hardware itself and works out which benchmarks the field is still missing.",
      "The project is ongoing rather than bounded by one semester, and it runs on real equipment, so a good deal of the work is hands-on. Mentees are asked to treat the research as a part-time job: come to the weekly meeting, and bring a slide or two on what you did. Research expectations are set at the first meeting. The work suits students interested in robotics, evaluations or biosecurity policy, and no single background covers all of it.",
    ],
    expectations: [
      "Assemble robots, including from open-source hardware",
      "3D print components",
      "Run vision-language-action models and world models in simulation and on hardware",
      "Research the benchmarks the field needs, including outreach to scientists",
    ],
    topics: ["Biosecurity", "Robotics"],
  },
  {
    title: "AI-DSS Military Escalation",
    visual: "cascade",
    mentors: [
      organizer("Rittik Bhattacharya", "Co-Lead of Cornell AI Alignment and co-leader of the policy reading group"),
      { name: "Kayla Schechter", position: "Co-mentor on the project, which CAIA runs with the Brooks Tech Policy Institute" },
    ],
    partner: {
      name: "Cornell Brooks School Tech Policy Institute",
      logoSrc: "/partners/cornell-brooks-tech-policy-institute.svg",
      logoWidth: 760,
      logoHeight: 75,
      href: "https://publicpolicy.cornell.edu/btpi/",
    },
    summary:
      "Could AI inside military decision support systems push a conflict toward escalation that would otherwise have been avoided? The team builds a risk model to find out, jointly with the Brooks Tech Policy Institute.",
    details: [
      "A research project aimed at simulating and critically evaluating the plausibility that the use of AI in military decision support systems (DSS) will cause existentially-risky military escalation. It’s in the early phases of ideation, meaning that admitted researchers will work with CAIA and the Brooks Tech Policy Institute (TPI) to develop this project throughout Spring 2027 with agency over the direction and outcomes of the project. We are fielding 3-5 governance-interested CAIA members for this project, and especially welcome those with an interest in rationalist analysis of existential risks.",
    ],
    topics: ["Policy", "Governance"],
  },
];

export interface Grant {
  title: string;
  amount: string;
  summary: string;
  /** The application form, or null while it is not open. */
  href: string | null;
}

/** Funding CAIA offers students directly, shown on the Get Involved page. */
export const GRANTS: Grant[] = [
  {
    title: "Research Grant",
    amount: "Up to $800",
    summary:
      "For compute, API credits, research tools and other costs of doing AI safety research, alongside mentorship from our research team on direction, experimental design and publication. Projects at any stage are welcome, early ideas included, and work approaching publication may be eligible for a follow-up grant.",
    href: APPLICATIONS.researchGrant,
  },
  {
    title: "Travel Grant",
    amount: "Up to $500",
    summary:
      "For transport, accommodation and registration at AI safety conferences, workshops and retreats, whether you are presenting your own work or going to learn. In return we ask you to bring something back to CAIA, through a talk or a reading group session.",
    href: APPLICATIONS.travelGrant,
  },
];
