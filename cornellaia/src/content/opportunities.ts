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
  researchGrant: "https://airtable.com/appjO4DuQKwI1MaNr/pagkvpRulv1Muvnn9/form",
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

export interface TeamProject {
  title: string;
  mentors: ProjectMentor[];
  partner?: ProjectPartner;
  /** A short summary for the card. */
  summary: string;
  /** The fuller description in the project dialog, one paragraph per entry. */
  details?: string[];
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
    mentors: [organizer("Jash Vira", "Co-Lead of Cornell AI Alignment")],
    summary:
      "Reinforcement learning can leave a model that hacks its reward in some settings and behaves well in others. We study how that split develops and what it says about model character.",
    details: [
      "Reinforcement learning changes how a model behaves, and sometimes the change is unwelcome: the model learns to hack its reward, or becomes misaligned in broader ways. What makes this hard to study is that the same model often looks fine in one context and not in another, so a single evaluation can miss the behavior entirely. This project asks how that context dependence arises during training and what it reveals about a model’s character.",
      "The team will work with open models and empirical evaluations, comparing how a model responds across settings that differ in framing, stakes or apparent oversight. Depending on what the early results show, the work may go on to look at model internals and to test interventions that reduce the unwanted behavior. The specific models and methods are deliberately left open, so the direction can follow the findings rather than a plan fixed in advance.",
      "The project suits students comfortable with Python, Git and basic ML tooling, who are careful with controls and negative results and who care about clear writing and data visualization. Mentees are expected to bring independent ideas and a particular area of strength, and to take ownership of what they produce.",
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
    mentors: [
      organizer("Arya Datla", "Co-Lead of Cornell AI Alignment"),
      organizer("Niranjan Nair", "Co-Lead of Cornell AI Alignment"),
    ],
    summary:
      "If a model is trained to act with low impact inside a sandbox, does it come out more aligned everywhere else? A pilot on a small model suggested it might, and this project tests whether that scales.",
    details: [
      "Lazy alignment is the idea that training a model for low-impact behavior in a controlled sandbox may generalize into a more aligned persona overall, without anyone having to specify good behavior task by task. A pilot on a smaller model found positive results, and this project asks whether the approach scales to larger ones and whether evaluation awareness can be controlled for.",
      "The setup compares three models in a server-like reinforcement learning environment: a base model, a control trained for software capabilities alone, and a low-impact model trained for both capability and restraint. Low impact is measured by how many out-of-scope actions a model takes and how many irreversible choices it makes while completing a task. Training uses DPO and NLL with LoRA adapters, and all three models are then run through broad alignment benchmarks to see whether rewarding low impact carries over.",
      "The project suits students with a background in linear algebra and statistics who are curious about alignment and RL environments. No prior work in AI safety is assumed.",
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
    mentors: [organizer("Suvadip Sana", "Co-Lead of Cornell AI Alignment")],
    summary:
      "Some models will take a misaligned action in one particular scenario and argue that it was justified, while refusing the same action everywhere else. This project studies that pattern and what sets it off.",
    details: [
      "Misaligned rationalization names a failure mode where a model takes a misaligned action in one particular setting and constructs a justification for it, while declining to take that action otherwise. The inconsistency is what makes it worth studying, since a model that refuses by default can still be brought to act and to defend having acted, and an evaluation run in the wrong setting would see none of it.",
      "The project is at an early stage and is being developed with a collaborator at the University of Rochester. The scope and the methods are still open, so students joining now would help shape the question as much as answer it.",
    ],
    topics: ["Deception", "Evaluation"],
  },
  {
    title: "Physical AI Safety",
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
      "Militaries are beginning to put AI into decision support systems, where it shapes which options a commander sees and how quickly they have to choose between them. This project asks how plausible it is that such systems drive escalation severe enough to count as an existential risk, rather than taking either the alarm or the reassurance on trust.",
      "The work is deliberately early. Students admitted to it will develop the project through Spring 2027 alongside CAIA and the Brooks Tech Policy Institute, with real agency over its direction and its outcomes. The likely shape, to be settled in a brainstorming session between mentors, mentees and TPI fellows after recruitment, is a risk model at the organizational level of how adopting frontier models in decision support changes the space of military behaviors.",
      "The team is looking for three to five governance-minded members, and especially welcomes anyone drawn to rationalist analysis of existential risk. Backgrounds in risk modeling and simulation, critical policy analysis, military organizational behavior or technical AI safety in simulated environments all fit well, and the weekly commitment is flexible.",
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
