export const profile = {
  name: "Iwan Outmani",
  email: "iwanoutmani38@gmail.com",
  linkedin: "https://www.linkedin.com/in/iwan-outmani/",
  github: "https://github.com/iv3an", // Add your profile URL to show GitHub in the navigation and footer.
  resume: "/Iwan-Outmani-Resume.pdf", // Optional: place a public PDF in public/ and set this to "/resume.pdf".
  intro: "I build software and study how to keep it secure.",
  journey: [
    "I spend a lot of time on my computer.",
    "Sometimes I even get things done.",
  ],
  focus: "Security & Networks",
  education: "Computer science at the University of South Florida",
  facts: [
    ["From", "Tétouan, Morocco"],
    ["Based in", "Tampa, Florida"],
    ["Languages", "Python, C, C++, JavaScript"],
    ["Tools", "Linux, Git, FastAPI, Neo4j, OpenGL"],
  ],
  bio: [
    "I grew up in Tétouan, Morocco. Now I’m studying computer science at USF.",
    "Most of my projects start the same way. I notice something I wish existed, then try to build it myself.",
    "I love hiking and spending time in nature. I also watch an unreasonable amount of videos about space. Especially black holes.",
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
    title: "RecMate",
    summary:
      "Finding a gym partner shouldn’t be this hard. I built an iOS app that matches students who train at the same gym, at the same time. Over 50 people joined the beta.",
    question: "Who trains at my gym when I do?",
    details: [
      "I used Google Places to help students find campus gyms. RecMate ranks potential partners by distance, training preferences, and how much their schedules overlap.",
      "I built real-time chat with WebSockets and used PostgreSQL row-level security so only the people in a conversation can read its messages.",
    ],
    tools: ["React Native", "TypeScript", "PostgreSQL"],
  },
  {
    title: "AWS IAM Permissions Review",
    label: "AWS IAM Review",
    summary:
      "I wanted to see how far one AWS role could reach. I built a graph that shows how permissions add up across roles.",
    question: "How far can one role reach?",
    details: [
      "I wrote a read-only Go client to map AWS roles, policies, and trust relationships in Neo4j.",
      "I traced indirect access paths with Cypher and generated Terraform changes I could review before narrowing permissions.",
    ],
    tools: ["Go", "Neo4j", "Terraform"],
  },
  {
    title: "Proxmox Home Server",
    summary:
      "I turned a spare computer into a home lab. It’s where I run my own services and experiment with network isolation.",
    question: "How do I keep my services separate?",
    details: [
      "I set up Docker and Pi-hole on Proxmox VE and used Nginx Proxy Manager to handle TLS.",
      "I separated services with OPNsense and VLANs. When I’m away from home, I use WireGuard and SSH to manage the server.",
    ],
    tools: ["Proxmox VE", "Docker", "WireGuard"],
  },
  {
    title: "HiveMind",
    summary:
      "My first AI agent project, built at HackUSF. I worked on the backend so you can follow the agent’s progress in real time.",
    question: "What’s happening while the browser waits?",
    details: [
      "At HackUSF 2026, I worked on the connection between HiveMind’s backend and the browser.",
      "I built a WebSocket endpoint in FastAPI so the server could send progress updates as the work ran, then deliver the results over the same connection.",
    ],
    tools: ["Python", "FastAPI", "WebSockets"],
  },
];
