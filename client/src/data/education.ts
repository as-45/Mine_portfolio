// Education, newest first.

export type Education = {
  school: string;
  degree: string;
  when: string;
  place: string;
  score?: string; // CGPA or percentage (remove the line to hide it)
  note?: string; // one extra line, optional
};

export const education: Education[] = [
  {
    school: 'PES University',
    degree: 'B.Tech in Computer Science and Engineering',
    when: 'Aug 2023 — Jun 2027',
    place: 'Bangalore',
    score: 'CGPA 7.2 / 10',
    note: 'Elective track: Systems Core & Design',
  },
  {
    school: 'CMR National PU College',
    degree: 'Class 12 (Pre-University)',
    when: 'Aug 2021 — May 2023',
    place: 'Bangalore',
    score: '82.3%',
  },
  {
    school: 'Cambridge School',
    degree: 'Class 10',
    when: 'Until May 2021',
    place: 'Bangalore',
    score: '90.8%',
    note: '100% in Computer Science',
  },
];