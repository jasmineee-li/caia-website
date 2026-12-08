export const EVENTS_CALENDAR_URL = "https://luma.com/cornellaia";

export const EVENTS_EMBED_URL =
  "https://luma.com/embed/calendar/cal-NrH7EP037bvvQtm/events?lt=light";

const PAST_EVENT_IDS = [
  "jst12JWoIZq2MEY",
  "vfwzibwhJEsB2sx",
  "gZ1HLC8ZVDneIqZ",
  "IXGr5rIHSYR4urE",
  "PLy4Dev5zraVoAo",
  "kObcYzfFqgVPvTN",
  "v9Juq969L7tifIN",
  "SuD0alEFo8h3ea1",
  "UmCIEAb6WnAeZE8",
];

export const PAST_EVENTS = [
  {
    title: "Technical Reading Group: Mechanistic Shaping",
    embedUrl: "https://luma.com/embed/event/evt-HkEFK4JTVfJsc0Z/simple",
  },
  {
    title: "Scott Aaronson (UT Austin, formerly OpenAI Superalignment): Are We Cooked?",
    embedUrl: "https://luma.com/embed/event/evt-jZchVF48NxtBJfv/simple",
  },
  {
    title: "Technical Reading Group: Neurons as an Interpretable Basis",
    embedUrl: "https://luma.com/embed/event/evt-YnrS7aK7stA5J4G/simple",
  },
  {
    title: "Guest Talk: Alex Turner, Former Research Scientist at Google DeepMind",
    embedUrl: "https://luma.com/embed/event/evt-JhBqWgkJumSz2Jb/simple",
  },
  {
    title: "Technical Reading Group: Automated AI R&D Risks",
    embedUrl: "https://luma.com/embed/event/evt-1Z6GkgsmkceRA2L/simple",
  },
  {
    title: "WICC x CAIA Social",
    embedUrl: "https://luma.com/embed/event/evt-4cB8BSdrnaWlZfo/simple",
  },
  {
    title: "CAIA Alumni Career Panel: Careers in AI Safety",
    embedUrl: "https://luma.com/embed/event/evt-hOs8vP8m4hWLbMo/simple",
  },
  {
    title: "Technical Reading Group: Agentic Misalignment",
    embedUrl: "https://luma.com/embed/event/evt-oFCw0k3EAuqbgar/simple",
  },
  {
    title: "CAIA Policy Reading Group (Oct 28)",
    embedUrl: "https://luma.com/embed/event/evt-PgCTjZG19lfNFeV/simple",
  },
  {
    title: "AI Safety Meets Robotics: The Case for Physical AI Safety",
    embedUrl: "https://luma.com/embed/event/evt-4kpifXUEpnspzea/simple",
  },
  {
    title: "Technical Reading Group: Neural Networks Are Already Clean",
    embedUrl: "https://luma.com/embed/event/evt-IKdHN2KhKRjjn5g/simple",
  },
  {
    title: "CAIA x DTI Dev Talk",
    embedUrl: "https://luma.com/embed/event/evt-6rcs1PgBl9WiF7I/simple",
  },
  {
    title: "CAIA Policy Reading Group",
    embedUrl: "https://luma.com/embed/event/evt-RLFswzxfSGG4KON/simple",
  },
  {
    title: "When Do Intrinsic Rewards Lead to Exploration? | Scott Viteri (Stanford)",
    embedUrl: "https://luma.com/embed/event/evt-FxZcmdOC3dYSKMH/simple",
  },
  {
    title: "CAIA Friends Exclusive Social",
    embedUrl: "https://luma.com/embed/event/evt-yp2ppbOLOE9h36a/simple",
  },
  {
    title: "CAIA Reading Group: OpenAI’s Model Misalignment Incidents",
    embedUrl: "https://luma.com/embed/event/evt-XlFFh5Bew5Ck1Fe/simple",
  },
  {
    title: "CAIA Open House & Mocktail Mixer",
    embedUrl: "https://luma.com/embed/event/evt-9DwdWxEE8Bizvmj/simple",
  },
  {
    title: "CAIA Reading Group #2: Emergent Misalignment & Narrow Finetuning",
    embedUrl: "https://luma.com/embed/event/evt-KyYeXM2StPOWIzg/simple",
  },
  {
    title: "Guest Talk: Distortion of AI Alignment, by Prof. Paul Gölz",
    embedUrl: "https://luma.com/embed/event/evt-K9RLHFdtIAVtSN8/simple",
  },
  {
    title: "CAIA @ Cornell Club Fest",
    embedUrl: "https://luma.com/embed/event/evt-xIhmHZXn51dKAw2/simple",
  },
  {
    title:
      "CAIA Reading Group: Concrete Problems in AI Safety & the OpenAI / Hugging Face Incident",
    embedUrl: "https://luma.com/embed/event/evt-IMXC3KrunBrBXGL/simple",
  },
  {
    title: "CAIA End-of-Semester Social",
    embedUrl: "https://luma.com/embed/event/evt-IUSkaQG54gA9czw/simple",
  },
  {
    title: "Dinner Social",
    embedUrl: "https://luma.com/embed/event/evt-aPXYSVBUTWhJDSf/simple",
  },
  ...PAST_EVENT_IDS.map((eventId, index) => ({
    title: `Past CAIA event ${index + 1}`,
    embedUrl: `https://luma.com/embed/event/evt-${eventId}/simple`,
  })),
];
