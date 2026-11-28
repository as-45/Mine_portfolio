// this contains all my skills 
// All my skills, grouped into rings. Ring 1 is the innermost.
// To add or remove a skill, just edit these lists.

export type SkillRing = {
  name: string; // group name shown in the key
  items: string[];
};

export const skillRings: SkillRing[] = [
  {
    name: 'Languages',
    items: ['Java', 'Python', 'C', 'C++', 'HTML/CSS', 'SQL', 'JavaScript'],
  },
  { 
    name: 'Backend & Web',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'React.js', 'FastAPI', 'Flask', 'REST APIs', 'WebSockets', 'Socket.io', 'Streamlit'],
  },
  {
    name: 'AI / ML',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'LangGraph', 'RAG', 'MCP', 'Ollama', 'SBERT', 'FAISS', 'OpenCV', 'Reinforcement Learning'],
  },
  {
    name: 'Data & DevOps',
    items: ['MongoDB', 'MySQL', 'Neo4j', 'Docker', 'Kubernetes', 'Kafka', 'Linux', 'Git', 'GitHub', 'CI/CD', 'Jest', 'Tailwind CSS'],
  },
];

