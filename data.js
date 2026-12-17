/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION FILE
 * Populated from GitHub (https://github.com/PrashantChavada24) & LinkedIn
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    brandShort: "PC",
    brandName: "Prashant.dev",
    name: "Prashant Chavda",
    role: "Dotnet Developer · Sharvaya Infotech",
    statusText: "Dotnet Developer @ Sharvaya Infotech · Ahmedabad",
    heroTitlePrefix: "Hi, I'm",
    heroHeadline: "Building dynamic web & .NET applications with clean logic.",
    heroSubtitle:
      "Dotnet Developer at Sharvaya Infotech & MCA graduate in Information Technology—building scalable web applications with ASP.NET, .NET Framework/Core, C#, and Microsoft SQL Server.",
    location: "Ahmedabad, Gujarat, India (IST · UTC+5:30)",
    email: "parshantchavda7@gmail.com",
    resumeUrl: "https://www.linkedin.com/in/prashant-chavda-24085b344/",
    githubHandle: "PrashantChavada24",
    socials: {
      github: "https://github.com/PrashantChavada24",
      linkedin: "https://www.linkedin.com/in/prashant-chavda-24085b344/",
      twitter: "https://instagram.com/prashant_chavda_2280"
    }
  },

  heroSnippet: {
    filename: "prashant.config.cs",
    lines: [
      { key: "name", value: '"Prashant Chavda"', type: "str" },
      { key: "role", value: '"Dotnet Developer @ Sharvaya Infotech"', type: "str" },
      { key: "stack", value: '["C#", "ASP.NET", ".NET Framework", "SQL Server"]', type: "str" },
      { key: "education", value: '"MCA (IT) · LJ University"', type: "str" },
      { key: "openToCollaborate", value: "true", type: "bool" }
    ],
    miniStats: [
      { value: "Sharvaya", label: "Current Company" },
      { value: "6", label: "GitHub Repos" },
      { value: "MCA (IT)", label: "LJ University" }
    ]
  },

  about: {
    bioTitle: "Turning complex requirements into simple, efficient web applications.",
    bioParagraphs: [
      "I'm an MCA student and Web & Software Developer based in Ahmedabad, focused on building dynamic applications using C#, ASP.NET, SQL Server, HTML, CSS, JavaScript, and Python.",
      "I enjoy working across backend logic, database design, and clean UI development—continuously improving my skills in .NET Core MVC, RESTful Web APIs, and problem-solving."
    ],
    stats: [
      { target: 6, suffix: "", label: "GitHub Repositories" },
      { target: 5, suffix: "+", label: "Featured Projects" },
      { target: 12, suffix: "", label: "GitHub Stars" },
      { target: 10, suffix: "+", label: "Core Technologies" }
    ],
    currentFocus: [
      {
        title: "ASP.NET Core MVC & Web APIs",
        desc: "Building structured CRUD systems and RESTful services in C#."
      },
      {
        title: "Database Design & SQL Server",
        desc: "Writing efficient SQL queries and relational schemas in MS SQL & MySQL."
      },
      {
        title: "Full-Stack Web Fundamentals",
        desc: "Combining clean HTML5, CSS3, JavaScript, React, and PHP/Laravel."
      }
    ]
  },

  skills: [
    { name: "C# / .NET Core", badge: "C#", category: "Backend & .NET", level: 90 },
    { name: "ASP.NET / MVC", badge: "NT", category: "Backend & .NET", level: 88 },
    { name: "RESTful Web APIs", badge: "AP", category: "Backend & .NET", level: 85 },
    { name: "PHP & Laravel", badge: "PH", category: "Backend & .NET", level: 80 },
    { name: "Java", badge: "JV", category: "Backend & .NET", level: 82 },
    { name: "Python & C", badge: "PY", category: "Backend & .NET", level: 78 },
    { name: "HTML5 & CSS3", badge: "UI", category: "Frontend", level: 92 },
    { name: "JavaScript", badge: "JS", category: "Frontend", level: 84 },
    { name: "React", badge: "RX", category: "Frontend", level: 76 },
    { name: "Microsoft SQL Server", badge: "SQ", category: "Database", level: 88 },
    { name: "MySQL", badge: "MY", category: "Database", level: 84 },
    { name: "Git & GitHub", badge: "GH", category: "Tools", level: 86 },
    { name: "Apache Server", badge: "AP", category: "Tools", level: 75 },
    { name: "Canva & Lightroom", badge: "DS", category: "Tools", level: 78 }
  ],

  projects: [
    {
      id: "mvc-crud",
      title: "MVC_CRUD — .NET Core MVC & SQL Server",
      category: ".NET & C#",
      gradient: "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)",
      shortDesc:
        "Full CRUD web application built using ASP.NET Core MVC architecture integrated with Microsoft SQL Server.",
      fullDesc:
        "A structured Model-View-Controller web application demonstrating Create, Read, Update, and Delete workflows backed by SQL Server, clean routing, and responsive HTML views.",
      tags: ["ASP.NET Core", "C#", "MVC", "SQL Server", "HTML"],
      highlights: [
        "Clean separation of Models, Views, and Controllers",
        "Microsoft SQL Server database integration for persistent records",
        "Structured form validation and data management views"
      ],
      liveUrl: "https://github.com/PrashantChavada24/MVC_CRUD",
      repoUrl: "https://github.com/PrashantChavada24/MVC_CRUD"
    },
    {
      id: "rajani-shopping-website",
      title: "Rajani Shopping Website",
      category: ".NET & C#",
      gradient: "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)",
      shortDesc:
        "Dynamic e-commerce shopping website built with ASP.NET for browsing products and managing online orders.",
      fullDesc:
        "An ASP.NET shopping platform designed to deliver a smooth online storefront experience with product listings, user flows, and backend database connectivity.",
      tags: ["ASP.NET", "C#", "SQL Server", "HTML", "CSS"],
      highlights: [
        "Dynamic product catalog and storefront pages",
        "ASP.NET backend logic for user and order workflows",
        "Clean, user-friendly shopping interface"
      ],
      liveUrl: "https://github.com/PrashantChavada24/Rajani_Shooping_Website-",
      repoUrl: "https://github.com/PrashantChavada24/Rajani_Shooping_Website-"
    },
    {
      id: "student-api",
      title: "student.api — .NET Core Web API",
      category: "API / Backend",
      gradient: "linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)",
      shortDesc:
        "RESTful Web API built with .NET Core and C# for managing student records via clean HTTP endpoints.",
      fullDesc:
        "A backend Web API service built in C# and .NET Core providing structured REST endpoints for creating, querying, updating, and deleting student data.",
      tags: [".NET Core", "C#", "Web API", "REST", "JSON"],
      highlights: [
        "RESTful endpoint design following standard HTTP verbs",
        "Strongly-typed C# models and controller actions",
        "Ready to connect with web or mobile frontend clients"
      ],
      liveUrl: "https://github.com/PrashantChavada24/student.api",
      repoUrl: "https://github.com/PrashantChavada24/student.api"
    },
    {
      id: "library-management-system",
      title: "Library Management System",
      category: "Java & PHP",
      gradient: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
      shortDesc:
        "Java-based Library Management System for organizing books, member records, and issue/return tracking.",
      fullDesc:
        "An object-oriented Library Management application developed in Java to streamline book cataloging, student/member tracking, and borrowing operations.",
      tags: ["Java", "OOP", "Database", "Management System"],
      highlights: [
        "Object-oriented design for books, members, and transactions",
        "Structured issue and return workflow tracking",
        "Clean, maintainable Java codebase"
      ],
      liveUrl: "https://github.com/PrashantChavada24/Library_Management_System",
      repoUrl: "https://github.com/PrashantChavada24/Library_Management_System"
    },
    {
      id: "hotel-booking-system",
      title: "Hotel Booking System",
      category: "Java & PHP",
      gradient: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
      shortDesc:
        "Web-based Hotel Booking System built with PHP for room availability, reservations, and guest management.",
      fullDesc:
        "A server-side PHP web application built to handle hotel room listings, customer booking requests, and reservation management with database persistence.",
      tags: ["PHP", "MySQL", "HTML5", "CSS3"],
      highlights: [
        "Room browsing and reservation workflow in PHP",
        "Structured backend handling for guest booking details",
        "Clean web forms and server-side validation"
      ],
      liveUrl: "https://github.com/PrashantChavada24/Hotel_Booking_System",
      repoUrl: "https://github.com/PrashantChavada24/Hotel_Booking_System"
    }
  ],

  experience: [
    {
      role: "Dotnet Developer",
      company: "Sharvaya Infotech · Full-time",
      period: "Mar 2026 — Present (10 mos)",
      bullets: [
        "Working on-site in Ahmedabad, Gujarat, India developing web and enterprise applications.",
        "Core technologies: .NET Core, .NET Framework, ASP.NET MVC, Web API, Third-Party API Integration, C#, Entity Framework, and Microsoft SQL Server."
      ]
    },
    {
      role: "Dotnet Developer (Internship)",
      company: "INFOTRONICX PRIVATE LIMITED · Internship",
      period: "Feb 2026 — Mar 2026 (2 mos)",
      bullets: [
        "Completed on-site .NET development internship in Ahmedabad, Gujarat, India.",
        "Worked with Microsoft SQL Server, .NET Framework, ASP.NET, and backend database logic."
      ]
    },
    {
      role: "Master of Computer Applications (MCA) — IT",
      company: "LJ University",
      period: "Jul 2024 — Jul 2026",
      bullets: [
        "Specialization in Information Technology, software engineering, and full-stack web development.",
        "Built multiple .NET Core MVC, ASP.NET, Web API, Java, and PHP projects alongside coursework."
      ]
    },
    {
      role: "Bachelor of Computer Application (BCA) — IT",
      company: "Bhakta Kavi Narsinh Mehta University (BKNMU), Junagadh",
      period: "Aug 2021 — Jun 2024",
      bullets: [
        "Graduated with Grade: A in Information Technology.",
        "Built strong fundamentals in programming (C, Java, Python), DBMS, and web technologies."
      ]
    }
  ]
};
