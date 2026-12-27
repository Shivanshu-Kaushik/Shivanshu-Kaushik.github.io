// One set of facts for every world. Change something here and all four follow.
export const me = {
  name: 'Shivanshu Kaushik', first: 'Shivanshu', last: 'Kaushik',
  role: 'Specialist Programmer', at: 'Infosys, Noida',
  email: 'shivanshukaushik.23o9@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shivanshu-kaushik/',
  github: 'https://github.com/Shivanshu-Kaushik',
};
export const invoice = {
  title: 'AI Invoice Auditor', where: 'Infosys, training capstone',
  what: 'It reads a supplier’s invoice in several languages, checks it against the order, and flags what doesn’t match.',
  part: 'I co-developed the LangGraph agent workflow and built the dashboard where a person reviews each flag, corrects values and asks questions about any invoice.',
  steps: ['Extract', 'Translate', 'Validate', 'ERP check', 'Index', 'Report'],
  tools: ['Python', 'LangGraph', 'LangChain', 'AWS Bedrock', 'Qdrant', 'PostgreSQL', 'Redis', 'FastAPI', 'Streamlit', 'Docker', 'MCP', 'A2A'],
};
export const xray = {
  title: 'Pneumonia Detection', where: 'IBM, project internship',
  what: 'I prepared chest X-\u2060rays for training, trained a DenseNet121 model on them and put it in an app. Upload a scan and it shows you its prediction.',
  tools: ['Python', 'TensorFlow', 'Keras', 'DenseNet121', 'OpenCV', 'Pandas', 'Streamlit'],
  code: 'https://github.com/Shivanshu-Kaushik/Pneumonia-Detection',
};
export const belt = {
  title: 'Conveyor Belt Inspection', where: 'UPES, academic project',
  what: 'A ResNet34 system that spots damaged products as they move past, even when the picture is blurred or badly lit.',
  tools: ['Python', 'TensorFlow', 'Keras', 'ResNet34', 'OpenCV', 'Pandas'],
  code: 'https://github.com/Shivanshu-Kaushik/Damaged-object-detection-on-convare-belt',
};
export const jobs = {
  now: { title: 'Specialist Programmer', org: 'Infosys', kind: 'Permanent role', city: 'Noida', when: 'Dec 2026 to now', note: 'At the Noida Development Centre.' },
  trainee: { title: 'Specialist Programmer', org: 'Infosys', kind: 'Trainee', city: 'Mysuru', when: 'Aug to Dec 2026', note: 'Agentic AI stream. Co-built the AI Invoice Auditor.' },
  ibm: { title: 'Project Intern', org: 'IBM', kind: 'Internship', city: 'Remote', when: 'Jun to Aug 2025', note: 'Pneumonia detection from chest X-\u2060rays.' },
};
export const school = { title: 'B.Tech in Computer Science', org: 'UPES, Dehradun', when: 'Aug 2022 to Jun 2026', note: 'AI and machine learning. CGPA 8.0 out of 10.' };
export const awards = [
  { title: 'Golden Appreciation Certificate', note: 'Sarvpriye Foundation, for volunteer work with self-help groups.' },
  { title: 'Accenture UK Developer and Technology', note: 'Virtual experience programme on Forage, January 2025.' },
];
export const skills = {
  agents: ['LangGraph', 'LangChain', 'RAG', 'Qdrant', 'MCP', 'A2A', 'AWS Bedrock', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Langfuse', 'Tesseract OCR'],
  vision: ['TensorFlow', 'Keras', 'OpenCV', 'DenseNet121', 'ResNet34', 'EfficientNetV2M', 'Pandas'],
  both: ['Python', 'Streamlit'],
  also: ['SQL', 'C++', 'Data structures and algorithms'],
};
