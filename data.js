/*
 * Portfolio content — the ONLY file you normally need to edit.
 * Empty strings ("") hide the matching element on the site.
 * Managed by the /portfolio skill in /Users/ruhisinha/projects/career/.claude/skills/portfolio
 */
window.PORTFOLIO = {
  name: "Ruhi Sinha",
  initials: "RS",
  title: "Oracle PL/SQL & Big Data Developer",
  tagline:
    "I build reliable data pipelines, PL/SQL back ends and regulatory reporting systems for global banks, working across Oracle, Spark and Hadoop.",
  location: "",                       // e.g. "New Jersey, USA"
  photo: "assets/profile.jpg",        // drop a square photo here; initials are shown until it exists
  resume: "assets/Ruhi_Sinha_Resume.pdf",

  contact: {
    email: "",                        // e.g. "name@example.com"
    linkedin: "",                     // e.g. "https://www.linkedin.com/in/handle"
    github: "https://github.com/sinharuhi",
    phone: ""
  },

  about: [
    "I'm a software developer with about 7 years of experience designing, building and supporting applications on Oracle, the Big Data ecosystem and .NET.",
    "Most of my work has been for banking clients such as Barclays and Deutsche Bank: risk, finance and treasury feeds, MI reporting automation, and Spark-Scala pipelines that move data from Oracle into Hadoop. Earlier I supported a C#/AutoCAD engineering design tool for Southern California Edison.",
    "I enjoy turning messy business requirements into clean, well-tested data flows, and I like mentoring new team members along the way."
  ],

  stats: [
    { value: "7+", label: "Years of experience" },
    { value: "4", label: "Enterprise projects" },
    { value: "3", label: "Global clients" }
  ],

  skills: [
    { group: "Databases", items: ["Oracle", "SQL Server", "Sybase"] },
    { group: "Languages", items: ["PL/SQL", "SQL", "Scala", "C#", "Python", "Unix Shell"] },
    { group: "Big Data", items: ["Apache Spark", "Spark-SQL", "Hadoop", "HDFS", "Hive", "Impala"] },
    { group: "Tools", items: ["SQL Developer", "IntelliJ", "Visual Studio", "Autosys", "JIRA", "Confluence", "Bitbucket", "BMC Remedy", "HP ALM"] },
    { group: "Practices", items: ["Agile / Scrum", "Requirement analysis", "Unit & system testing", "Release management", "Technical documentation", "Mentoring"] }
  ],

  experience: [
    {
      company: "Capgemini",
      role: "Senior Consultant, Oracle Developer",
      period: "Jun 2021 – Present",
      location: "Pune, India",
      client: "Barclays",
      project: "RFT: Risk, Finance & Treasury",
      summary:
        "Batch-driven enrichment of TETB and adjustment feeds producing daily, monthly and quarterly reports for downstream systems, orchestrated with Autosys and Unix scripts.",
      points: [
        "Gather and review requirements with business users; implement and unit-test PL/SQL changes.",
        "Run daily scrum calls and track delivery in JIRA.",
        "Coordinate releases, change-request implementation and handovers.",
        "Onboard new joiners through knowledge-transfer sessions."
      ],
      tech: ["PL/SQL", "Unix Shell", "Autosys", "SQL Developer", "JIRA", "Bitbucket"]
    },
    {
      company: "Infosys Limited",
      role: "Technology Analyst, Spark-Scala Developer",
      period: "Sep 2019 – Jun 2021",
      location: "Pune, India",
      client: "Deutsche Bank",
      project: "RiBB: Risk in Banking Book",
      summary:
        "Back-end Spark-Scala processing that powers Tableau reporting on banking-book risk.",
      points: [
        "Moved data from the Tank (Oracle) layer to the landing/CDL (Hadoop) layer.",
        "Developed and enhanced Spark-SQL/Scala pipelines.",
        "Created Impala tables for smooth downstream processing.",
        "Delivered user stories and defects on schedule in an Agile team."
      ],
      tech: ["Spark", "Scala", "Hive", "Impala", "IntelliJ", "Bitbucket"]
    },
    {
      company: "Infosys Limited",
      role: "PL/SQL Developer",
      period: "Jan 2018 – Aug 2019",
      location: "Pune, India",
      client: "Deutsche Bank",
      project: "MI Reporting",
      summary:
        "Optimized and automated MI reporting: XML data from 14 Actimize forms is parsed, cleansed and loaded into Oracle, then exposed to the secure data lake through views.",
      points: [
        "Analyzed BRDs/FRDs and wrote technical specification and design documents.",
        "Designed tables and built packages, procedures, functions, triggers and views.",
        "Performed unit testing and prepared deployment instructions.",
        "Led code reviews and walkthroughs with the client."
      ],
      tech: ["PL/SQL", "Oracle", "Actimize", "SQL Developer", "JIRA"]
    },
    {
      company: "Infosys Limited",
      role: "Production Support",
      period: "Dec 2016 – Dec 2017",
      location: "Bhubaneswar, India",
      client: "Southern California Edison",
      project: "T&D: Transmission & Distribution",
      summary:
        "Supported GDT, a C#/WCF Windows application built on AutoCAD for SCE planners and designers (load calculation, cable tension, voltage drop and more).",
      points: [
        "Delivered enhancements, break fixes and service requests.",
        "Built and deployed the GDT MSI installer with Visual Studio.",
        "Performed unit and system testing with full UT/ST/UAT documentation.",
        "Raised and implemented change requests for IDs and certificates."
      ],
      tech: ["C#", "WCF", "Visual Studio", "Sybase", "BMC Remedy", "HP ALM"]
    }
  ],

  education: [
    {
      degree: "B.Tech, Electronics & Communication Engineering",
      school: "Gandhi Institute for Technological Advancement (BPUT)",
      place: "Bhubaneswar, Odisha",
      year: "2016"
    },
    {
      degree: "Higher Secondary (Science), CBSE",
      school: "St. Karen's Secondary School",
      place: "Patna, Bihar",
      year: "2011"
    }
  ],

  certifications: [
    { name: "Infosys Global Agile Developer Certification", issuer: "Infosys" },
    { name: "Six-month generic & stream technical training", issuer: "Infosys, Mysore" }
  ]
};
