export const portfolioData = {
  personalInfo: {
    name: "Sabarinathan",
    title: "Computer Science Engineering Student",
    email: "k.sabari.developer@gmail.com",
    phone: "+91 91594 29105",
    location: "Ariyalur, Tamilnadu (Open to Relocate)",
    github: "https://github.com/sabarinathan1310",
    linkedin: "https://www.linkedin.com/in/sabariengineer",
    summary: "Computer Science and Engineering graduate with hands-on experience in Python development and web technologies. Skilled in HTML, CSS, JavaScript, Python, and SQL, with practical experience building software projects, including an AI-based facial recognition application. Familiar with Git, GitHub, and WordPress. Seeking an entry-level IT opportunity to apply technical skills, contribute to real-world projects, and grow as a software developer.",
    careerObjective: "Seeking a challenging software engineering role or internship where I can apply my skills in front-end development, Python engineering, and AI chatbot creation to build modern, reliable, and scalable products.",
    hobbies: ["Practicing programming", "Browsing tech contents"],
    languages: ["Tamil", "English"]
  },
  skills: [
    {
      category: "Programming Languages",
      items: [
        { name: "Python", level: "Advanced" },
        { name: "Java", level: "Intermediate" },
        { name: "C", level: "Basic" }
      ]
    },
    {
      category: "Web Technologies",
      items: [
        { name: "HTML5", level: "Advanced" },
        { name: "CSS3", level: "Advanced" },
        { name: "JavaScript", level: "Intermediate" }
      ]
    },
    {
      category: "Database",
      items: [
        { name: "MySQL", level: "Intermediate" }
      ]
    },
    {
      category: "Tools & CRM",
      items: [
        { name: "Git", level: "Advanced" },
        { name: "GitHub", level: "Advanced" },
        { name: "VS Code", level: "Advanced" },
        { name: "MS Excel", level: "Intermediate" }
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "Finding Missing Person Using AI",
      category: "AI & ML",
      tech: ["Python", "OpenCV", "Face Recognition", "Deep Learning"],
      description: "Developed an advanced AI facial recognition system to search and identify missing persons from images.",
      details: [
        "Developed AI system to identify missing persons from images using facial recognition algorithms.",
        "Built deep learning face detection pipeline with preprocessing for varied lighting conditions to ensure high accuracy."
      ],
      github: "https://github.com/sabarinathan1310/Finding-Missing-Person-Using-AI"
    },
    {
      id: 5,
      title: "Spice Slice Restaurant",
      category: "Software Development",
      tech: ["HTML5", "CSS3", "Responsive Design", "Netlify"],
      description: "A modern culinary restaurant web application featuring interactive digital menus, price tiers, and direct online food ordering.",
      details: [
        "Architected an interactive multi-course menu showcasing starters, main courses, and snacks with itemized pricing.",
        "Integrated direct online order pathways and location coordinates to streamline customer ordering workflows.",
        "Built with fully responsive CSS layout structures ensuring smooth cross-device browsing across desktop and mobile."
      ],
      github: "https://github.com/sabarinathan1310/Spice_Slice_Restaurant",
      demo: "https://spice-slice.netlify.app/"
    },
    {
      id: 6,
      title: "CM to Inch Converter",
      category: "Software Development",
      tech: ["JavaScript", "HTML5", "CSS3", "DOM Manipulation", "Netlify"],
      description: "An interactive precision measurement utility providing instant real-time centimeter-to-inch mathematical conversions.",
      details: [
        "Implemented real-time mathematical conversion algorithms with two-decimal precision calculation.",
        "Engineered instant dynamic DOM manipulation to display conversion output with zero reload latency.",
        "Crafted a focused, mobile-friendly interface designed for rapid everyday unit calculation."
      ],
      github: "https://github.com/sabarinathan1310/cm_to_inch_converter",
      demo: "https://cm-to-inch-covertor.netlify.app/"
    },
    {
      id: 7,
      title: "HS Caterings",
      category: "Software Development",
      tech: ["WordPress", "Astra", "Elementor", "Responsive Design", "Netlify"],
      description: "An event planning and celebration management web application showcasing curated event experiences, services, testimonials, and direct booking pathways.",
      details: [
        "Designed curated event showcases covering birthday parties, weddings, corporate events, and private celebrations.",
        "Built a six-service offering section, client testimonials, and an interactive Lightbox photo gallery using WordPress and Elementor.",
        "Integrated direct WhatsApp, phone, and email inquiry pathways with responsive navigation, deployed on Netlify."
      ],
      github: "https://github.com/sabarinathan1310/hs-catering",
      demo: "https://hs-catering.netlify.app/"
    },
    {
      id: 3,
      title: "Pong Game",
      category: "Games",
      tech: ["Python", "Turtle Graphics", "Time Module"],
      description: "A simple two-player Pong Game built using Python's Turtle graphics module, recreating the classic arcade experience.",
      details: [
        "Built two-player local gameplay with responsive keyboard controls for paddle movement.",
        "Implemented real-time score tracking and dynamic ball speed scaling after paddle collisions.",
        "Configured game logic with a winning condition threshold declaring a winner at 10 points."
      ],
      github: "https://github.com/sabarinathan1310/pong-game"
    },
    {
      id: 4,
      title: "Breakout Game",
      category: "Games",
      tech: ["Python", "Pygame"],
      description: "A classic arcade Breakout Game developed using Python and Pygame featuring full physics and collision detection.",
      details: [
        "Developed brick wall grid generator rendering 60 destroyable bricks across 10 columns and 6 rows.",
        "Engineered real-time collision detection logic handling ball bounces off the paddle, wall, and brick boundaries.",
        "Built automated game status flow orchestrating Game Over and Win screen states running at 60 FPS."
      ],
      github: "https://github.com/sabarinathan1310/break-out-game"
    },
    {
      id: 8,
      title: "Snake Game",
      category: "Games",
      tech: ["JavaScript", "HTML5 Canvas", "CSS3", "Netlify"],
      description: "A classic arcade Snake Game built with vanilla JavaScript and HTML5 Canvas featuring grid-based movement, live score tracking, and pause controls.",
      details: [
        "Built a 500x500 HTML5 Canvas game board with arrow-key steering and dynamic food spawning.",
        "Implemented real-time score tracking, Spacebar pause/resume toggling, and boundary collision Game Over detection.",
        "Engineered with lightweight vanilla HTML5, CSS3, and JavaScript with zero external dependencies, deployed on Netlify."
      ],
      github: "https://github.com/sabarinathan1310/Snake-Game",
      demo: "https://simple-snake-games.netlify.app/"
    }
  ],
  education: [
    {
      degree: "Bachelor of Engineering in Computer Science and Engineering",
      institution: "Oxford Engineering College | Anna University",
      period: "2022 - 2026",
      status: "Graduated: 2026",
      location: "Trichy, Tamilnadu"
    },
    {
      degree: "Higher Secondary School",
      institution: "Kalaimagal Hr. Secondary School | Thular",
      period: "2021 - 2022",
      status: "Completed",
      location: "Ariyalur, Tamilnadu"
    }
  ],
  certifications: [
    {
      title: "Web Development",
      issuer: "DonBosco Tech, Accenture",
      duration: "40 days Course",
      description: "Intense course covering foundational web development architectures, front-end coding, and responsive design systems.",
      pdfPath: "/certificates/don_bosco_web_development.pdf"
    },
    {
      title: "AI and Green Skills",
      issuer: "Edunet Foundation",
      duration: "Professional Certificate",
      description: "Explored artificial intelligence applications, green technology concepts, and sustainable engineering processes.",
      pdfPath: "/certificates/NM_Certificate.pdf"
    },
    {
      title: "RPA Foundation Course (Diploma)",
      issuer: "UiPath",
      duration: "Diploma Certification",
      description: "Mastered basic robotic process automation principles, building workflow bots, and orchestrating automation tasks.",
      pdfPath: "/certificates/NM_Certificate (1).pdf"
    },
    {
      title: "Experience Based Project Learning",
      issuer: "IBM",
      duration: "Project Badge",
      description: "Acquired cloud development, team collaboration, and Agile software development skills through industry projects.",
      pdfPath: "/certificates/NM_Certificate (2).pdf"
    }
  ]
};
