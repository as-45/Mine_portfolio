// Achievements: the win first, then participations.

export type Achievement = {
  title: string;
  where: string; // who ran it
  when: string;
  result: string; // shown on the right, e.g. "1st place"
  highlight?: boolean; // true = result shown in gold
  detail: string; // one or two lines
};

export const achievements: Achievement[] = [
  {
    title: 'Fin-a-thon',
    where: 'PES University',
    when: 'May 2024',
    result: '1st of 38 teams',
    highlight: true,
    detail:
      '24-hour team challenge: plan how a company’s fintech product gets people to discover it, trust it and buy it, including the product architecture and a software feasibility analysis.',
  },
  {
    title: 'Amazon ML Challenge 2026',
    where: 'Amazon · Unstop',
    when: '2026',
    result: 'Participant',
    detail:
      '72-hour business entity-resolution challenge — matching business records by name and address across countries. Team of 4; final score 0.977, ranked 843.',
  },
  {
    title: 'Razorpay AI Buildathon',
    where: 'Razorpay',
    when: 'Sep 2026',
    result: 'Participant',
    detail:
      'Track 1, AI Growth & Agentic Commerce: built a shopping agent that does all of the shopping within the signed spent limit',
  },
];