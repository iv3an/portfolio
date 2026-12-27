export const profile = {
  name: "Iwan Outmani",
  email: "iwanoutmani38@gmail.com",
  linkedin: "https://www.linkedin.com/in/iwan-outmani/",
  github: "https://github.com/iv3an", // Add your profile URL to show GitHub in the navigation and footer.
  resume: "", // Optional: place a public PDF in public/ and set this to "/resume.pdf".
  intro: "I build software and study how to keep it secure.",
  journey: [
    "I spend a lot of time on my computer.",
    "Sometimes I even get things done.",
  ],
  focus: "Security & Networks",
  education:
    "Computer science at the University of South Florida",
  facts: [
    ["From", "Tétouan, Morocco"],
    ["Based in", "Tampa, Florida"],
    ["Languages", "Python, C, C++, JavaScript"],
    ["Tools", "Linux, Git, FastAPI, Neo4j, OpenGL"],
  ],
  bio: [
    "I grew up in Tétouan, Morocco. Now I’m studying computer science at USF.",
    "Most of my projects start the same way. I notice something I wish existed, then try to build it myself.",
    "Away from the keyboard, I’m usually at the gym or somewhere outdoors. I love hiking, camping, and spending time in nature. I also watch an unreasonable amount of wildlife documentaries.",
  ],
  contact:
    "I’m looking for a summer 2027 internship in software engineering or cybersecurity.",
};

export type Project = {
  title: string;
  label?: string;
  summary: string;
  question: string;
  details: string[];
  tools: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "AWS IAM Permissions Review",
    label: "AWS IAM Review",
    summary: "Mapping how AWS roles can lead to elevated permissions.",
    question: "Which roles can reach more than they need?",
    details: [
      "I used read-only AWS access to map IAM roles in Neo4j. Following the connections between roles let me trace paths to elevated permissions.",
      "I generated Terraform changes to narrow the permissions. Keeping the changes separate from the review let me inspect the proposed edits before applying anything.",
    ],
    tools: ["Neo4j", "Terraform"],
  },
  {
    title: "HiveMind",
    summary: "Streaming live progress and results to the browser at HackUSF.",
    question: "What’s happening while the browser waits?",
    details: [
      "At HackUSF 2026, I worked on the connection between HiveMind’s backend and the browser.",
      "I built a WebSocket endpoint in FastAPI so the server could send progress updates as the work ran, then deliver the results over the same connection.",
    ],
    tools: ["Python", "FastAPI", "WebSockets"],
  },
];
