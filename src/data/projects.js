export const projectsData = [
  {
    id: "arduino-footstep-generator",
    title: "Arduino UNO Footstep Power Generator",
    subtitle: "Kinetic-to-Electrical Energy Harvesting Prototype",
    category: "Hardware & IoT",
    featured: true,
    badge: "Hardware & IoT",
    status: "Completed Prototype",
    period: "2024",
    summary: "An innovative piezoelectric energy harvesting system built with Arduino UNO that converts footstep kinetic pressure into usable electrical energy with real-time telemetry.",
    description: `Designed and built an end-to-end clean kinetic energy harvesting mechanism. The system utilizes piezoelectric sensor arrays positioned beneath high-traffic tiles to convert mechanical stress from human footsteps into electrical potential. An Arduino UNO micro-controller manages smart power accumulation, voltage rectification, capacitor charge monitoring, and real-time OLED power telemetry.`,
    highlights: [
      "Piezoelectric sensor matrix engineered for maximum pressure-to-voltage conversion",
      "Bridge rectifier and supercapacitor charging circuit with overvoltage protection",
      "Arduino UNO embedded C firmware for real-time voltage monitoring and battery management",
      "OLED display showing live milliwatt generation, step counts, and stored power metrics",
      "Demonstrated viable power generation capable of charging IoT sensor nodes and emergency LED systems"
    ],
    tags: ["Arduino UNO", "Embedded C", "Piezoelectric Transducers", "IoT", "Circuit Design", "Power Electronics"],
    links: {
      github: "https://github.com/",
      demo: "#",
      schematic: "#"
    },
    metrics: [
      { label: "Voltage Output", value: "Up to 12V Peak" },
      { label: "Microcontroller", value: "ATmega328P (UNO)" },
      { label: "Efficiency Boost", value: "+38% Rectified" },
      { label: "Application", value: "Smart Flooring / IoT" }
    ],
    colorTheme: "from-cyan-500 to-blue-600",
    gradientBorder: "border-cyan-500/30 hover:border-cyan-400"
  },
  {
    id: "solar-geyser-research",
    title: "Solar Geyser Research & Working Prototype",
    subtitle: "Eco-Friendly Thermal Energy System",
    category: "Green Tech & Research",
    featured: true,
    badge: "Renewable Energy",
    status: "Research & Built",
    period: "2024",
    summary: "Conducted comprehensive thermal dynamics research and constructed a highly efficient solar water heating system prototype minimizing heat dissipation.",
    description: `Researched, modeled, and constructed an eco-friendly solar thermal water heater. Engineered parabolic/flat solar collectors with selective black-body absorption coatings and vacuum-insulated storage to achieve rapid water heating without grid electricity. Documented thermal efficiency metrics across various sunlight angles and ambient temperature ranges.`,
    highlights: [
      "Conducted extensive thermodynamic research on solar absorption and convection losses",
      "Constructed a high-retention thermal storage tank with dual-layer insulation",
      "Optimized copper coil fluid circulation for passive thermosiphon flow without external pumps",
      "Achieved peak water temperatures exceeding 65°C solely utilizing natural solar radiation",
      "Authored research documentation outlining cost-effective deployment for rural & semi-urban households"
    ],
    tags: ["Renewable Energy", "Thermodynamics", "Solar Thermal", "Green Engineering", "Prototyping", "R&D"],
    links: {
      github: "https://github.com/",
      demo: "#",
      paper: "#"
    },
    metrics: [
      { label: "Peak Temp", value: "65°C+ Solar" },
      { label: "Circulation", value: "Thermosiphon (0W)" },
      { label: "Heat Retention", value: "14+ Hours" },
      { label: "Cost Reduction", value: "~60% vs Electric" }
    ],
    colorTheme: "from-amber-500 to-orange-600",
    gradientBorder: "border-amber-500/30 hover:border-amber-400"
  },
  {
    id: "python-10hr-course",
    title: "Python 10-Hour YouTube Masterclass",
    subtitle: "Comprehensive Programming & Project Course",
    category: "Software & Teaching",
    featured: true,
    badge: "Content & Teaching",
    status: "Published on YouTube",
    period: "2024",
    summary: "Created, produced, and taught an in-depth 10-hour Python masterclass covering fundamentals, data structures, OOP, file handling, and practical projects.",
    description: `Authored the curriculum and delivered an intensive 10-hour video course on YouTube designed to take absolute beginners to confident Python programmers. Structured into progressive modules covering syntax, control structures, lists/dictionaries, functional programming, OOP, error handling, file I/O, and real-world scripting utilities with hands-on coding exercises.`,
    highlights: [
      "Crafted 10+ hours of structured, clear video tutorials with illustrated slides and live terminal coding",
      "Taught core language concepts: variables, data structures, loops, functions, OOP, and exception handling",
      "Built 4 hands-on mini-projects on screen demonstrating practical problem-solving",
      "Provided open-source GitHub repositories containing notes, cheatsheets, and exercise solutions",
      "Cultivated active student discussions in comments, resolving coding queries and debugging issues"
    ],
    tags: ["Python", "YouTube", "Technical Teaching", "Data Structures", "OOP", "Curriculum Design", "Open Source"],
    links: {
      youtube: "https://youtube.com/",
      github: "https://github.com/",
      notes: "#"
    },
    metrics: [
      { label: "Course Length", value: "10+ Hours" },
      { label: "Platform", value: "YouTube" },
      { label: "Core Topics", value: "15+ Modules" },
      { label: "Projects Built", value: "4 Mini Apps" }
    ],
    colorTheme: "from-emerald-500 to-teal-600",
    gradientBorder: "border-emerald-500/30 hover:border-emerald-400"
  },
  {
    id: "dbms-relational-engine",
    title: "DBMS Relational Architecture & Optimization",
    subtitle: "Schema Design, Normalization & Query Engine",
    category: "Database & Systems",
    featured: false,
    badge: "DBMS & Systems",
    status: "Academic Project",
    period: "2024 - 2025",
    summary: "Structured relational database models, advanced SQL optimizations, 3NF/BCNF normalization, and transaction ACID simulation.",
    description: `Engineered normalized relational schemas (1NF through BCNF) with optimized query indexing and execution plans. Implemented complex SQL operations including nested subqueries, joins, stored procedures, triggers, and simulated ACID transaction isolation levels for concurrency control.`,
    highlights: [
      "Engineered clean relational schemas eliminating data redundancy and update anomalies",
      "Wrote and benchmarked complex multi-table SQL queries with B-Tree and Hash indexes",
      "Implemented stored procedures, triggers, and constraint integrity rules",
      "Analyzed query execution plans to minimize full table scans and memory overhead"
    ],
    tags: ["DBMS", "SQL", "MySQL", "Normalization", "Query Optimization", "Relational Modeling", "ACID"],
    links: {
      github: "https://github.com/",
      demo: "#"
    },
    metrics: [
      { label: "Normalization", value: "3NF & BCNF" },
      { label: "Databases", value: "MySQL / PostgreSQL" },
      { label: "Optimization", value: "Indexed Queries" },
      { label: "Focus", value: "ACID & Schema Design" }
    ],
    colorTheme: "from-purple-500 to-indigo-600",
    gradientBorder: "border-purple-500/30 hover:border-purple-400"
  }
];

export const projectCategories = [
  "All",
  "Hardware & IoT",
  "Green Tech & Research",
  "Software & Teaching",
  "Database & Systems"
];
