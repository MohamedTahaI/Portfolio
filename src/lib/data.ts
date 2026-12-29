export const profile = {
  name: "Mohamed Taha",
  fullName: "Mohamed Taha Ibrahim",
  role: "Front-End Developer",
  headline: "Software Engineer | Front-End Developer",
  location: "Cairo, Egypt",
  email: "Mohamed.taha.eb@gmail.com",
  github: "https://github.com/MohamedTahaI",
  linkedin: "https://www.linkedin.com/in/mohamed-taha-98b73b428/",
  facebook: "https://www.facebook.com/mohamed.taha.240807",
  cv: "/Mohamed_Taha_CV.pdf",
  summary:
    "I build React front-ends for industrial monitoring systems at Steadratech. Before that, I worked on the embedded side of the Bus Rapid Transit smart access gates.",
};

export const about = [
  "My main track is front-end development with React, with a solid grasp of fundamentals and system design that carries over to any framework.",
  "I started in embedded systems, writing C for microcontrollers, so I understand the hardware behind the dashboards I build. I also have foundational knowledge of back-end development, React Native and DevOps.",
];

export const education = [
  { label: "Education", title: "B.Sc. Computer Engineering", text: "Modern Academy, Cairo, 2025. Very Good, GPA 3.4." },
  { label: "Training", title: "React and Embedded Systems", text: "React and System Design. Advanced Embedded Systems and Embedded Diploma at Edges for Training." },
];

export const skills = [
  { title: "Front-End & Mobile", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "React Native", "Expo", "Redux", "React Router", "React Query"] },
  { title: "Back-End & Data", items: ["Node.js", "NestJS", "Express", "REST APIs", "MongoDB", "SQLite", "SQL", "Python"] },
  { title: "Embedded", items: ["C/C++", "STM32", "ARM", "AVR", "Tiva C", "Raspberry Pi", "RTOS", "AUTOSAR"] },
  { title: "Protocols & Industrial", items: ["UART", "SPI", "I2C", "CAN", "Ethernet", "TCP", "MQTT", "SCADA/PLC"] },
  { title: "Tools", items: ["Git", "GitHub", "Docker", "WordPress", "Figma AI", "Claude"] },
  { title: "Fundamentals", items: ["Data Structures & Algorithms", "OOP", "System Design", "Problem Solving"] },
];

export const experience = [
  {
    role: "Front-End Developer",
    company: "Steadratech",
    period: "Apr 2026 – Present",
    points: [
      "Own the front-end of a SCADA-style platform for oil and gas, factories and industrial systems.",
      "Improve user experience, rendering performance and the design system with reusable React components.",
      "Build interfaces with 3D views of machines and oil fields, with live sensor readings and controls over Ethernet, TCP and MQTT.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Transport Information Technology (TransIT)",
    period: "Aug 2025 – Jan 2026",
    points: [
      "Developed the embedded side of the smart access gates in the Bus Rapid Transit (BRT) project.",
      "Handled hardware integration and linked the gates with the ticketing mobile app.",
    ],
  },
  {
    role: "Web Developer",
    company: "TerraTech Egypt",
    period: "Mar 2024 – Jan 2025",
    points: [
      "Maintained the company's WordPress site, then rebuilt it from scratch in HTML, CSS and JavaScript.",
    ],
  },
  {
    role: "IT Support",
    company: "International Cables Factory",
    period: "Jul 2022 – Oct 2022",
    points: ["Networked departments and printers, and set up fingerprint attendance for HR."],
  },
];

export const internships = [
  {
    company: "General Petroleum Company (GPC)",
    track: "Networking",
    date: "Aug 2023",
    text: "Worked on networking infrastructure connecting company buildings and linking petroleum measurement equipment across sites.",
  },
  {
    company: "AMIT Learning",
    track: "Embedded Systems",
    date: "Jul 2023",
    text: "Practiced Embedded C, microcontrollers and communication protocols, and developed a Smart Home system with sensors and actuators.",
  },
  {
    company: "AMIT Learning",
    track: "Web Development",
    date: "Aug 2022",
    text: "Learned HTML, CSS and PHP fundamentals, and built a personal portfolio website to present my work.",
  },
];

type Link = { label: string; href: string };
export type Project = { title: string; tag: string; text: string; stack: string[]; links: Link[]; image?: string; photo?: string; credit?: string };

const gh = (repo: string) => `${profile.github}/${repo}`;

export const projects: Project[] = [
  {
    title: "FOCMA Store",
    tag: "Full-Stack Web",
    text: "Store for handmade paracord watch straps with an admin dashboard for orders, products and the home page.",
    stack: ["React", "Node.js", "Express", "SQLite"],
    links: [{ label: "Live Demo", href: "https://focma-project.vercel.app/" }, { label: "Code", href: gh("FocmaProject") }],
    image: "/projects/focma.webp",
  },
  {
    title: "BRT Bus Validator",
    tag: "Embedded",
    text: "Fare validation for BRT smart gates: reads QR and NFC tickets and confirms them with the server over AES-encrypted Ethernet.",
    stack: ["C", "STM32", "W5500", "PN532"],
    links: [{ label: "BRT app", href: "https://play.google.com/store/apps/details?id=com.brt_customer&hl=en" }],
    image: "/projects/brt.webp",
    photo: "Cairo BRT electric bus at Police Academy station",
    // the photo's licence asks for the author to be named; shown when hovering the picture
    credit: "Photo: Walid777999, Wikimedia Commons, CC BY-SA 4.0 (cropped)",
  },
  {
    title: "ADAS",
    tag: "Graduation Project",
    text: "Driving simulation and prototype car with auto-parking, emergency braking, lane keeping and drowsiness detection.",
    stack: ["Tiva C", "Raspberry Pi", "YOLOv5", "Unreal Engine"],
    links: [],
  },
  {
    title: "Building Manager",
    tag: "Mobile & Desktop",
    text: "Android and Windows app for building finances: dues, expenses, overdue units and reports, synced to a read-only Google Sheet.",
    stack: ["React Native", "Expo", "Electron", "SQLite"],
    links: [{ label: "Code", href: gh("AppMangement") }],
  },
  {
    title: "Dalil",
    tag: "Mobile",
    text: "Offline-first Android app for a travel agency: bookings, payments, hotel balances, commissions and profit.",
    stack: ["React Native", "Expo", "TypeScript", "SQLite"],
    links: [{ label: "Code", href: gh("Dashboard-Company-Mangement-") }],
  },
  {
    title: "Beauty by Hajar",
    tag: "Front-End Web",
    text: "Makeup store with a shopping cart, built without any framework.",
    stack: ["JavaScript", "HTML", "CSS"],
    links: [{ label: "Live Demo", href: "https://e-commarce-hajerstore.vercel.app/" }, { label: "Code", href: gh("E-commarce-HajerStore-") }],
    image: "/projects/hajar.webp",
  },
  {
    title: "Door Locker Security",
    tag: "Embedded",
    text: "Two microcontrollers over UART with an EEPROM password, motor and alarm.",
    stack: ["C", "ATmega32"],
    links: [{ label: "Code", href: gh("Door-Locker-Security-Systems") }],
    image: "/projects/door-locker.webp",
  },
  {
    title: "Ultrasonic Distance Meter",
    tag: "Embedded",
    text: "Distance measurement with Timer1 input capture and a layered driver architecture.",
    stack: ["C", "ATmega32"],
    links: [{ label: "Code", href: gh("Distance-Measurement") }],
  },
  {
    title: "Smart Home & Irrigation",
    tag: "Embedded",
    text: "Smart home and automatic irrigation systems with sensor-based control.",
    stack: ["C", "ATmega32"],
    links: [],
  },
];
