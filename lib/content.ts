// All the text and links on the site live here. Edit this file to update the portfolio.
export const profile = {
  name: "Aman Kumar Sah",
    headline: "I build well designed, architected, maintainable & scalable systems.",
  intro:
    "Final-year BCS (Hons) student in Kathmandu with hands-on experience developing full-stack systems and skilled in Java, Python, Data Science & ML, particularly Neural Networks, CNN and Deep Learning. I have practical experience in UI/UX, networking and cloud, and focus on building scalable, maintainable and well-architected systems and research. Apart from my technical background, I have experience in teaching and the MIS department in an academic organization.",
  email: "amanshah0120@gmail.com",
  github: "https://github.com/amanthereel",
  linkedin: "https://www.linkedin.com/in/amansah0101",
  photo: "/aman.jpg",
  cv: "/Aman_Kumar_Sah_CV.pdf",
  site: "https://amankumarsah1.com.np",
  youtubeMusic: "oPA0z4W-kcU",
}

export const nav = [
  { id: "skills", label: "Technology Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience & Education" },
  { id: "contact", label: "Contact" },
]

// icon = file name in /public/tools
export const tools: { name: string; icon?: string }[] = [
  { name: "Java", icon: "java" },
  { name: "Python", icon: "python" },
  { name: "Spring Boot", icon: "spring" },
  { name: "FastAPI", icon: "fastapi" },
  { name: "Flutter", icon: "flutter" },
  { name: "MySQL", icon: "mysql" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "SQLite", icon: "sqlite" },
  { name: "Pandas", icon: "pandas" },
  { name: "NumPy", icon: "numpy" },
  { name: "Scikit-learn", icon: "scikitlearn" },
  { name: "TensorFlow", icon: "tensorflow" },
  { name: "PyTorch", icon: "pytorch" },
  { name: "OpenCV", icon: "opencv" },
  { name: "Selenium", icon: "selenium" },
  { name: "Tableau" },
  { name: "YOLOv8" },
  { name: "MQTT" },
  { name: "ThingsBoard" },
]

export const skillGroups = [
  { title: "Backend and data", items: ["Java", "Python", "Spring Boot", "FastAPI", "MySQL", "PostgreSQL", "MongoDB", "SQLite"] },
  { title: "Data science and ML", items: ["Neural networks", "CNN", "Deep learning", "TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "Pandas", "NumPy"] },
  { title: "Mobile, design and cloud", items: ["Flutter", "UI/UX", "Networking", "Cloud"] },
  { title: "Testing and QA", items: ["SQAP", "Unit", "Integration", "System", "Selenium automation"] },
]

export type Project = {
  title: string
  tag: string
  summary: string
  stack: string[]
  visual: "detect" | "pipeline" | "map" | "bars"
  link: string
  linkLabel: string
  image?: string // e.g. "/projects/wildlife.png" (replaces the drawn graphic)
}

export const projects: Project[] = [
  {
    title: "Wildlife Sight Reporting & Conflict Prevention",
    tag: "Computer vision",
    summary: "A wildlife reporting system with YOLOv8-based species detection, backend APIs, database management and geospatial heatmaps.",
    stack: ["YOLOv8", "APIs", "Database", "Heatmaps"],
    visual: "detect",
    link: profile.github, // replace with the repository URL
    linkLabel: "GitHub",
  },
  {
    title: "Post-Flood Water Monitoring",
    tag: "IoT",
    summary: "A simulated ESP32 monitoring pipeline with offline buffering, recovery synchronization, six-rule alerting and live dashboards.",
    stack: ["Python", "SQLite", "MQTT/TLS", "ThingsBoard"],
    visual: "pipeline",
    link: profile.github, // replace with the repository URL
    linkLabel: "GitHub",
  },
  {
    title: "NYC Road Safety Analytics",
    tag: "Data visualization",
    summary: "Collision data shown through geographic heatmaps, time patterns, borough comparisons and injury severity trends.",
    stack: ["Tableau", "Heatmaps", "Trends"],
    visual: "map",
    link: "", // paste the Tableau Public URL to show the button
    linkLabel: "Tableau",
  },
  {
    title: "Nepal Disaster Analysis",
    tag: "Data visualization",
    summary: "Interactive views of casualty trends, seasonal hazards and high-risk districts.",
    stack: ["Tableau", "Dashboards"],
    visual: "bars",
    link: "", // paste the Tableau Public URL to show the button
    linkLabel: "Tableau",
  },
]

export const experience = {
  role: "MIS Management & Secondary Level Teacher",
  place: "Lalitpur Secondary School, Lalitpur",
  period: "April 2025 – April 2026",
  points: [
    "Managed the MIS: LMS administration, and results and billing facilitation.",
    "Gave technical support to students and staff.",
    "Taught the secondary-level curriculum.",
  ],
}

export const certification = {
  title: "AWS Cloud Practitioner Essentials",
  issuer: "Amazon Web Services",
  date: "November 2023",
}

export const education = [
  { title: "Bachelor of Computer Science (Hons)", place: "IIMS College, Naxal, Kathmandu", period: "2023 – 2027" },
  { title: "+2 Science (PCMB)", place: "Mithila Institute of Technology, Janakpur", period: "2021 – 2023" },
  { title: "Secondary Education Examination (SEE)", place: "Monastic Secondary School, Janakpur", period: "Completed 2021" },
]

export const languages = ["English", "Nepali", "Hindi", "Maithili"]
