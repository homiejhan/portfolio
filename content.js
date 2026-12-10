/* =====================================================================
   PORTFOLIO CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit to fill in the site.
   Education is real. Everything still labelled "Mock" is placeholder
   data so you can see how each section looks.

   Tips
   - Any field you leave out (or set to "") is simply not shown.
   - Text fields are plain text. Lists are arrays: ["one", "two"].
   - Put your own images/videos in the /media folder and reference them
     like  src: "media/my-robot.jpg"  (paths are relative to index.html).
   - Dates are free text: "Aug 2025", "Fall 2025", "Present", etc.
   - people: [{ name, role, url }]  — role and url are optional.
   ===================================================================== */

window.PORTFOLIO = {
  /* ------------------------------------------------------------------
     SITE-WIDE
     ------------------------------------------------------------------ */
  site: {
    brand: "Justin Han's Portfolio",   // top-left heading (links home)
    name: "Justin Han",
    email: "hello@example.com",         // shown in footer / contact
    links: [
      { label: "GitHub", url: "https://github.com/" },
      { label: "LinkedIn", url: "https://www.linkedin.com/" },
      { label: "Resume", url: "#" },
    ],
    // "dark" (deep-space look) or "light" (clean white look).
    // Visitors can still flip it with the toggle in the nav.
    defaultTheme: "dark",
  },

  /* ------------------------------------------------------------------
     HOME / ABOUT ME
     ------------------------------------------------------------------ */
  home: {
    badge: "Open to Summer 2027 internships",   // small pill above the intro
    // Each string is one line of the big headline. The last line gets
    // the accent-coloured period automatically.
    headline: ["Engineer who builds", "things that move"],
    intro:
      "Mock intro: a one-to-two sentence summary of who you are, what you study, and the kind of problems you like working on. Keep it short and specific.",
    ctas: [
      { label: "View projects", href: "#/projects/school", primary: true },
      { label: "About me", href: "#about" },
    ],
    about: {
      heading: "A little about me",
      paragraphs: [
        "Mock paragraph: where you're from, what got you into engineering, and what you're focused on right now.",
        "Mock paragraph: what you do outside of class (teams, clubs, side projects), and what you're looking for next.",
      ],
      // Quick facts shown in the card beside the paragraphs
      facts: [
        { label: "Based in", value: "City, State" },
        { label: "Studying", value: "Electrical & Computer Engineering @ UT Austin" },
        { label: "Focus", value: "Embedded systems · Robotics · Software" },
        { label: "Currently", value: "Mock role at Mock Company" },
      ],
    },
  },

  /* ------------------------------------------------------------------
     PAGE HEADINGS
     The small label, big heading and intro line at the top of each tab.
     ------------------------------------------------------------------ */
  pages: {
    education: {
      eyebrow: "Education",
      heading: "Where I've learned",
      intro: "Electrical and Computer Engineering at The University of Texas at Austin, with a minor in Business Foundations.",
    },
    experience: {
      eyebrow: "Experience",
      heading: "Where I've worked",
      intro: "Mock intro: the kinds of teams you've worked on and the impact you like to have.",
    },
    projects: {
      eyebrow: "Projects",
      heading: "Things I've built",
      intro: "Mock intro: a short line about how you approach building things.",
      // Labels + one-line blurbs for the three project tabs
      tabs: {
        school: { label: "For School", blurb: "Mock blurb: coursework, labs, and capstone work." },
        software: { label: "Personal Software", blurb: "Mock blurb: apps, tools, and experiments built on my own time." },
        embedded: { label: "Personal Embedded", blurb: "Mock blurb: hardware, firmware, and robots built on my own time." },
      },
    },
    teaching: {
      eyebrow: "Teaching",
      heading: "Teaching & mentorship",
      intro: "Mock intro: why you teach and who you've worked with.",
    },
  },

  /* ------------------------------------------------------------------
     EDUCATION
     - schools:   the summary card(s) at the top
     - semesters: the semester-by-semester history (shown newest first
                  if newestFirst is true, otherwise in the order written)

     Each course:
       { code, name, hours, note, domains: [], tags: [], description, skills: [] }
     Clicking a course opens its description ("What it covers") and its
     skills ("Skills I gained"). Leave both out for a plain row.
     `note` is a small tag on the row, e.g. "Audited".
     `domains` drive the filter bar above the timeline.
     `tags` (optional) mark the course type, e.g. ["Project", "Elective"]:
     they show on the row and drive the second row of filter chips.
     Project  = built around a lab or project, per the catalog.
     Elective = upper-division technical course not required of every ECE
                major. Adjust both lists to match your degree plan.
     Optional per semester: gpa: "3.90"  (shown as a chip if you add it)
                            inProgress: true  (adds an "In progress" chip)
                            upcoming: true    (adds an "Upcoming" chip)

     Course descriptions below are condensed from the UT Austin course
     catalog (catalog.utexas.edu). The skills are drafted from those
     descriptions, so edit them to match what you actually took away.
     Entries marked CONFIRM are not described in the catalog and were
     written from the course title alone.
     ------------------------------------------------------------------ */
  education: {
    // Domains for the "Filter by domain" bar, in the order the chips appear.
    // Each course lists one or more of these in its `domains`.
    domains: [
      "Computer Architecture",
      "Embedded Systems",
      "Signal Processing",
      "Software",
      "AI",
      "Circuits",
      "Math",
      "Business",
      "Design & Communication",
      "General Education",
    ],
    // Course types for the second row of filter chips. A course opts in with
    // `tags: ["Project"]` and shows the tag on its row; `label` is the chip text.
    courseTags: [
      { tag: "Project", label: "Project courses" },
      { tag: "Elective", label: "Electives" },
    ],
    schools: [
      {
        name: "The University of Texas at Austin",
        degree: "B.S. Electrical and Computer Engineering",
        minor: "Minor in Business Foundations",
        location: "Austin, TX",
        start: "Aug 2023",
        end: "Present",
        stats: [
          { label: "GPA", value: "3.72" },
          { label: "UT credit hours completed", value: "115" },
          { label: "Classification", value: "Senior" },
        ],
        summary:
          "Studying Electrical and Computer Engineering in the Cockrell School of Engineering, with coursework concentrated in embedded systems, computer architecture, signal processing and software design. A minor in Business Foundations adds accounting, finance, marketing, management, information systems and business law.",
        highlights: ["Embedded Systems", "Computer Architecture", "Signal Processing", "Software Design", "Business Foundations"],
      },
    ],
    newestFirst: true,
    semesters: [
      /* ---------------- Fall 2023 ---------------- */
      {
        term: "Fall 2023",
        label: "Year 1",
        hours: 13,
        summary: "First semester at UT: ECE fundamentals in circuits and computing, alongside multivariable calculus.",
        courses: [
          {
            code: "ECE 302",
            name: "Introduction to Electrical Engineering",
            domains: ["Circuits"],
            hours: 3,
            description:
              "What electrical engineers do and how they work: problem-solving techniques, analysis and design methods, and professional ethics, alongside the analysis of resistive circuits (Thevenin/Norton equivalents, mesh and nodal analysis) and the DC response of operational amplifiers.",
            skills: ["Nodal & mesh analysis", "Thevenin / Norton equivalents", "Op-amp circuits", "Engineering problem solving"],
          },
          {
            code: "ECE 306",
            name: "Introduction to Computing",
            domains: ["Computer Architecture"],
            hours: 3,
            description:
              "Computing from the bits up: number formats, arithmetic and logic operations, digital logic, and the Von Neumann model of memory, registers and instruction execution. Covers machine and assembly language programming, structured programming and debugging, I/O through device registers, subroutines, traps and stacks.",
            skills: ["Assembly language programming", "Digital logic fundamentals", "How a processor executes instructions", "Structured debugging"],
          },
          {
            code: "M 408D",
            name: "Sequences, Series, and Multivariable Calculus",
            domains: ["Math"],
            hours: 4,
            description:
              "Second semester of the accelerated calculus sequence: methods of integration, parametric equations, sequences and infinite series, power series, functions of several variables, partial derivatives and multiple integrals.",
            skills: ["Infinite & power series", "Partial derivatives", "Multiple integrals"],
          },
          {
            // CONFIRM: the catalog only describes the umbrella "First-Year Signature Course".
            code: "UGS 303",
            name: "First-Year Signature Course: Indigenous Latin America Today",
            domains: ["General Education"],
            hours: 3,
            description:
              "A First-Year Signature Course: a lecture and discussion class that introduces scholarly, interdisciplinary analysis of a contemporary issue and the university's research resources. This section focused on Indigenous peoples of Latin America today.",
            skills: ["Interdisciplinary analysis", "Academic research & writing", "Seminar discussion"],
          },
        ],
      },

      /* ---------------- Spring 2024 ---------------- */
      {
        term: "Spring 2024",
        label: "Year 1",
        hours: 13,
        summary: "Honors embedded systems and software design, with differential equations.",
        courses: [
          {
            code: "ECE 319H",
            name: "Introduction to Embedded Systems: Honors",
            domains: ["Embedded Systems"],
            hours: 3,
            description:
              "Embedded systems from the ground up: machine language execution, assembly and C programming, local variables and subroutines, input/output synchronization, analog-to-digital and digital-to-analog conversion, debugging and interrupts.",
            skills: ["Embedded C & assembly", "Interrupt-driven I/O", "ADC / DAC interfacing", "Debugging on hardware"],
          },
          {
            code: "ECE 312H",
            name: "Software Design and Implementation I: Honors",
            domains: ["Software"],
            hours: 3,
            description:
              "Problem solving, design and implementation techniques for imperative programming in C/C++, along with software design principles (modularity, coupling and cohesion), software engineering tools, elementary data structures and asymptotic analysis.",
            skills: ["C / C++ programming", "Elementary data structures", "Modular software design", "Asymptotic analysis"],
          },
          {
            code: "M 427J",
            name: "Differential Equations with Linear Algebra",
            domains: ["Math"],
            hours: 4,
            description:
              "Ordinary differential equations, vector spaces, linear operators and eigenvalues, systems of linear differential equations, and an introduction to partial differential equations and Fourier series.",
            skills: ["Solving differential equations", "Eigenvalue methods", "Fourier series"],
          },
          {
            code: "ANT 305",
            name: "Expressive Culture",
            domains: ["General Education"],
            hours: 3,
            description:
              "How cultural assumptions shape the way we tell and respond to stories, from fairy tales to movies to televised news.",
            skills: ["Cultural analysis", "Critical media literacy", "Analytical writing"],
          },
        ],
      },

      /* ---------------- Fall 2024 ---------------- */
      {
        term: "Fall 2024",
        label: "Year 2",
        hours: 18,
        summary: "Circuits, probability and a heavy dose of math, plus the first Business Foundations course.",
        courses: [
          {
            code: "ECE 411",
            name: "Circuit Theory",
            domains: ["Circuits"],
            hours: 4,
            description:
              "Capacitance and inductance; first- and second-order transient response, including op-amp circuits; sinusoidal steady-state analysis; Bode plots; complex power in single- and three-phase systems; transformers; two-port networks; and computer-aided analysis and design.",
            skills: ["Transient & AC steady-state analysis", "Bode plots & frequency response", "Op-amp circuit design", "Circuit simulation"],
          },
          {
            code: "ECE 351K",
            name: "Probability and Random Processes",
            domains: ["Math", "Signal Processing"],
            hours: 3,
            description:
              "Probability, random variables, statistics and random processes: conditioning, expectation, distributions, the law of large numbers and central limit theorem, confidence intervals, hypothesis testing, estimation, stationary processes and Markov chains.",
            skills: ["Probabilistic modeling", "Statistical estimation & hypothesis testing", "Random processes & Markov chains"],
          },
          {
            code: "M 340L",
            name: "Matrices and Matrix Calculations",
            domains: ["Math"],
            hours: 3,
            description: "Techniques of matrix calculation and the applications of linear algebra.",
            skills: ["Matrix computation", "Solving linear systems", "Applied linear algebra"],
          },
          {
            code: "M 325K",
            name: "Discrete Mathematics",
            domains: ["Math"],
            hours: 3,
            description:
              "A transition from computational calculus to rigorous, proof-based mathematics, covering logic, set theory, relations and functions, combinatorics, and graph theory and graph algorithms.",
            skills: ["Proof writing", "Combinatorics", "Graph theory & graph algorithms", "Formal logic"],
          },
          {
            code: "ACC 310F",
            name: "Foundations of Accounting",
            domains: ["Business"],
            hours: 3,
            description:
              "An introduction to financial and managerial accounting, emphasizing the content, interpretation and uses of accounting reports: how net income and financial position are determined and reported, and how accounting supports planning and controlling a firm's operations.",
            skills: ["Reading financial statements", "Managerial accounting", "Planning & cost control"],
          },
          {
            code: "E S 260",
            name: "Service Learning for Engineers",
            domains: ["Design & Communication"],
            tags: ["Project"],
            hours: 2,
            description: "Supervised participation in a service-learning project that helps meet a community need.",
            skills: ["Community-focused engineering", "Project teamwork", "Stakeholder communication"],
          },
        ],
      },

      /* ---------------- Spring 2025 ---------------- */
      {
        term: "Spring 2025",
        label: "Year 2",
        hours: 11,
        summary: "Digital logic design and engineering communication, with marketing and a second service-learning project.",
        courses: [
          {
            code: "ECE 316",
            name: "Digital Logic Design",
            domains: ["Computer Architecture"],
            hours: 3,
            description:
              "Boolean algebra; analysis and design of combinational and sequential logic circuits; state machine design with state tables and graphs; circuit simulation; applications to computer design; and hardware description languages and FPGAs.",
            skills: ["Combinational & sequential logic design", "Finite state machines", "HDL design & simulation", "FPGA implementation"],
          },
          {
            code: "ECE 333T",
            name: "Engineering Communication",
            domains: ["Design & Communication"],
            hours: 3,
            description:
              "Advanced engineering communication, with emphasis on technical documents, oral reports and graphics, including collaborative work involving online communication and research.",
            skills: ["Technical writing", "Oral presentations", "Technical graphics", "Collaborative research"],
          },
          {
            code: "MKT 320F",
            name: "Foundations of Marketing",
            domains: ["Business"],
            hours: 3,
            description:
              "Basic marketing concepts and terminology: how marketing strategy is developed, marketing's role within the firm, the external influences on strategy, and the basic analytical tools for marketing decisions.",
            skills: ["Marketing strategy", "Market analysis", "Marketing decision tools"],
          },
          {
            code: "E S 260",
            name: "Service Learning for Engineers",
            domains: ["Design & Communication"],
            tags: ["Project"],
            hours: 2,
            description: "Supervised participation in a service-learning project that helps meet a community need.",
            skills: ["Community-focused engineering", "Project teamwork", "Stakeholder communication"],
          },
        ],
      },

      /* ---------------- Summer 2025 ---------------- */
      {
        term: "Summer 2025",
        label: "Summer",
        hours: 14,
        summary: "A software-heavy summer: algorithms and object-oriented design in Java.",
        courses: [
          {
            code: "ECE 360C",
            name: "Algorithms",
            domains: ["Software"],
            tags: ["Elective"],
            hours: 3,
            description:
              "Advanced problem-solving methods and algorithm design principles, complexity analysis, the nature and handling of intractability, and the common classes of algorithms and their applications.",
            skills: ["Algorithm design", "Complexity analysis", "Reasoning about intractability", "Applying classic algorithm families"],
          },
          {
            code: "ECE 422C",
            name: "Software Design and Implementation II",
            domains: ["Software"],
            tags: ["Elective"],
            hours: 4,
            description:
              "Engineering software with a focus on abstraction: specifying, designing, implementing and testing object-oriented programs in Java. Covers abstract data types, inheritance, polymorphism, generics, common data structures, exception handling, algorithm analysis and teamwork models.",
            skills: ["Object-oriented design in Java", "Data structures & generics", "Testing & exception handling", "Team software development"],
          },
          {
            code: "MIS 302F",
            name: "Foundations of Information Technology Management",
            domains: ["Business"],
            hours: 3,
            description:
              "How information technology creates competitive advantage and improves decision making, business processes, operations and organizational design, viewed across management, finance, marketing, human resources and operations.",
            skills: ["IT strategy", "Business process analysis", "Technology-driven decision making"],
          },
          {
            code: "R S 353E",
            name: "Beyond the New Testament",
            domains: ["General Education"],
            hours: 3,
            description:
              "A study of early Christian writings left out of the Christian Bible, examining narrative, religion and violence, gendered expectations, fantasy literature and religious authority, with an emphasis on disciplined methods of interpretation.",
            skills: ["Close reading & textual analysis", "Historical interpretation", "Analytical writing"],
          },
          {
            code: "PED 106C",
            name: "Beginning Pickleball",
            domains: ["General Education"],
            hours: 1,
            description:
              "Learning to play pickleball: the basic shots, scoring, rules, serve order, safety and etiquette, practiced through singles and doubles matches.",
            skills: ["Pickleball fundamentals", "Doubles strategy"],
          },
        ],
      },

      /* ---------------- Fall 2025 ---------------- */
      {
        term: "Fall 2025",
        label: "Year 3",
        hours: 17,
        summary: "Computer architecture, signals and systems, and vector calculus, plus business law and an international internship.",
        courses: [
          {
            code: "ECE 460N",
            name: "Computer Architecture",
            domains: ["Computer Architecture"],
            tags: ["Elective"],
            hours: 4,
            description:
              "Instruction set architecture and microarchitecture: physical and virtual memory, caches, interrupts and exceptions, integer and floating-point arithmetic, I/O and buses, and performance techniques such as pipelining, out-of-order execution and branch prediction. Includes a lab designing a microarchitecture at the behavioral level.",
            skills: ["Pipelining & out-of-order execution", "Cache & virtual memory design", "Microarchitecture simulation", "Performance trade-off analysis"],
          },
          {
            code: "ECE 313",
            name: "Linear Systems and Signals",
            domains: ["Signal Processing"],
            hours: 3,
            description:
              "Representation of signals and systems; system properties; sampling; Laplace and z-transforms; transfer functions and frequency response; convolution; stability; the Fourier transform; and feedback and control applications, with computer analysis in MATLAB or Python.",
            skills: ["Fourier, Laplace & z-transforms", "Convolution & frequency response", "Stability & feedback analysis", "MATLAB / Python signal analysis"],
          },
          {
            code: "M 427L",
            name: "Advanced Calculus for Applications II",
            domains: ["Math"],
            hours: 4,
            description:
              "Vector calculus: matrices, the gradient, divergence and curl of a vector field, multiple integrals and chain rules, line and surface integrals, and Green's theorems in the plane and in space.",
            skills: ["Vector calculus", "Line & surface integrals", "Multivariable modeling"],
          },
          {
            code: "LEB 320F",
            name: "Foundations of Business Law and Ethics",
            domains: ["Business"],
            hours: 3,
            description: "An introduction to the legal problems that confront businesses in the global environment.",
            skills: ["Business law fundamentals", "Ethical decision making", "Legal risk awareness"],
          },
          {
            // CONFIRM: not listed in the current catalog; written from the course title.
            code: "L A 321",
            name: "International Internship",
            domains: ["General Education"],
            hours: 3,
            description: "Academic credit for an internship completed abroad, pairing the work experience with structured coursework.",
            skills: ["Cross-cultural collaboration", "Professional communication", "Adapting to a new work environment"],
          },
        ],
      },

      /* ---------------- Spring 2026 ---------------- */
      {
        term: "Spring 2026",
        label: "Year 3",
        hours: 14,
        summary: "Signal processing in theory and in real time, alongside embedded systems design and finance.",
        courses: [
          {
            code: "ECE 445L",
            name: "Embedded Systems Design Laboratory",
            domains: ["Embedded Systems"],
            tags: ["Project", "Elective"],
            hours: 4,
            description:
              "The design of microcontroller-based embedded systems, interfacing from both the hardware and the software side, with applications in audio, data acquisition and communication systems.",
            skills: ["Microcontroller system design", "Hardware / software interfacing", "Data acquisition & audio I/O", "Debugging on real hardware"],
          },
          {
            code: "ECE 445S",
            name: "Real-Time Digital Signal Processing Laboratory",
            domains: ["Signal Processing"],
            tags: ["Project", "Elective"],
            hours: 4,
            description:
              "Digital signal processing algorithms and their simulation and real-time implementation in audio and communication systems: filters, pulse shaping and matched filtering, modulation and demodulation, adaptive filters, carrier recovery, symbol synchronization, equalization, quantization and data conversion.",
            skills: ["Real-time DSP implementation", "Digital modulation & demodulation", "Matched & adaptive filtering", "Carrier recovery & symbol sync"],
          },
          {
            code: "ECE 351M",
            name: "Digital Signal Processing",
            domains: ["Signal Processing"],
            tags: ["Elective"],
            hours: 3,
            description:
              "Sampling, aliasing and truncation effects; discrete and fast Fourier transform methods; convolution and deconvolution; FIR and IIR filter design; Wiener, Kalman and other filters; and spectral estimation.",
            skills: ["FFT-based analysis", "FIR / IIR filter design", "Sampling & aliasing analysis", "Spectral estimation"],
          },
          {
            code: "FIN 320F",
            name: "Foundations of Finance",
            domains: ["Business"],
            hours: 3,
            description:
              "Principles of effective financial management, including planning, organization and control; financial intermediaries; securities markets; and evaluating alternative assets, debt and capital structures.",
            skills: ["Financial planning & control", "Asset valuation", "Capital structure analysis"],
          },
        ],
      },

      /* ---------------- Summer 2026 ---------------- */
      {
        term: "Summer 2026",
        label: "Summer",
        hours: 3,
        summary: "Business Foundations coursework in management and organizational behavior.",
        courses: [
          {
            code: "MAN 320F",
            name: "Foundations of Management and Organizational Behavior",
            domains: ["Business"],
            hours: 3,
            description:
              "An introduction to the management of organizations, approached from the perspectives of strategy and planning, organizational behavior and operations management.",
            skills: ["Strategy & planning", "Organizational behavior", "Operations management"],
          },
        ],
      },

      /* ---------------- Fall 2026 ---------------- */
      {
        term: "Fall 2026",
        label: "Year 4",
        hours: 10,
        inProgress: true,
        summary:
          "Senior year: engineering design, wireless communications and multithreaded programming, plus an audited graduate course on building LLM applications.",
        courses: [
          {
            code: "ECE 364D",
            name: "Introduction to Engineering Design",
            domains: ["Design & Communication"],
            tags: ["Project"],
            hours: 3,
            description:
              "An introduction to the engineering design process: assessing and documenting engineering problems and customer needs, gathering and verifying requirements, high-level system design, and writing and presenting design specifications, with attention to economic, environmental, ethical, safety and social issues and to effective teamwork.",
            skills: ["Requirements gathering & verification", "System-level design", "Design specifications", "Team project execution"],
          },
          {
            code: "ECE 471C",
            name: "Wireless Communications Laboratory",
            domains: ["Signal Processing"],
            tags: ["Project", "Elective"],
            hours: 4,
            description:
              "The fundamentals of wireless communication from a digital signal processing perspective: linear modulation and demodulation, orthogonal frequency division multiplexing, synchronization, channel estimation and equalization, communication in fading channels, and wireless standards.",
            skills: ["Modulation & demodulation", "OFDM", "Channel estimation & equalization", "Synchronization"],
          },
          {
            // CONFIRM: a special-topics course; the catalog only lists the umbrella
            // "Topics in Electrical Engineering". Written from the course title.
            code: "ECE 379K",
            name: "Multithreaded Programming, Architecture and Tools",
            domains: ["Software", "Computer Architecture"],
            tags: ["Elective"],
            hours: 3,
            description:
              "A special-topics course on multithreaded programming: writing correct, fast parallel code, how multicore architectures execute it, and the tools used to debug and profile it.",
            skills: ["Multithreaded programming", "Synchronization & race-condition debugging", "Multicore architecture", "Performance profiling tools"],
          },
          {
            // CONFIRM: a graduate special-topics course; this topic is not described
            // in the catalog. Written from the course title.
            code: "INF 385T",
            name: "Building LLM Applications",
            domains: ["AI", "Software"],
            tags: ["Elective"],
            note: "Audited",
            description:
              "A graduate special-topics course in the School of Information on designing and building applications powered by large language models.",
            skills: ["LLM application design", "Prompting & evaluation", "Working with LLM APIs"],
          },
        ],
      },

      /* ---------------- Spring 2027 ---------------- */
      {
        term: "Spring 2027",
        label: "Year 4",
        hours: 7,
        upcoming: true,
        summary: "Planned: the senior design project and requirements engineering.",
        courses: [
          {
            // The catalog lists this as ECE 464K (variants: 464H, 464R, 464S, 464G, 464C).
            code: "ECE 464",
            name: "Senior Design Project",
            domains: ["Design & Communication"],
            tags: ["Project"],
            hours: 4,
            description:
              "The second half of senior design: implementing the engineering system designed in the previous course, including design review, prototyping, project testing and design modifications; addressing economic, environmental, ethical, safety and social issues; documenting the work; publicly presenting the results; and working effectively in a team.",
            skills: ["Prototyping & system integration", "Design reviews & testing", "Technical documentation", "Team project delivery"],
          },
          {
            code: "ECE 361Q",
            name: "Requirements Engineering",
            domains: ["Software", "Design & Communication"],
            tags: ["Elective"],
            hours: 3,
            description:
              "Methods and technology for acquiring, representing, documenting, verifying, validating and maintaining requirements: text-based, graphical and computational requirements models; analysis to reconcile conflicting stakeholder viewpoints; requirements traceability and evolution; and change management.",
            skills: ["Requirements elicitation & modeling", "Verification & validation", "Stakeholder conflict resolution", "Traceability & change management"],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------
     EXPERIENCE
     type: "Internship" | "Full-time" | "Part-time" | "Contract" | anything
     ------------------------------------------------------------------ */
  experience: [
    {
      company: "Acme Robotics",
      role: "Embedded Software Intern",
      type: "Internship",
      start: "May 2025",
      end: "Aug 2025",
      location: "City, State",
      description:
        "Mock description: what the team does and what your role was responsible for, in one or two sentences.",
      contributions: [
        "Mock impact: built X, which reduced Y by Z%.",
        "Mock impact: owned the bring-up of a new sensor board end to end.",
        "Mock impact: wrote test tooling adopted by the rest of the team.",
      ],
      tags: ["C", "FreeRTOS", "STM32", "Python"],
      people: [
        { name: "Jane Doe", role: "Manager" },
        { name: "Alex Kim", role: "Mentor" },
        { name: "Sam Rivera", role: "Fellow intern" },
      ],
    },
    {
      company: "Nimbus Software Co.",
      role: "Software Engineer (Part-time)",
      type: "Part-time",
      start: "Jan 2025",
      end: "Present",
      location: "Remote",
      description: "Mock description of the company, team, and scope of your work.",
      contributions: [
        "Mock impact: shipped a feature used by N users.",
        "Mock impact: cut API latency from A ms to B ms.",
      ],
      tags: ["TypeScript", "React", "PostgreSQL"],
      people: [
        { name: "Priya Patel", role: "Tech lead" },
        { name: "Morgan Lee", role: "Designer" },
      ],
    },
  ],

  /* ------------------------------------------------------------------
     PROJECTS  (three tabs: school / software / embedded)

     slideshows: a project can have any number of slideshows, and each
     slideshow can have any number of slides. Slides auto-advance every
     `interval` ms (default 3000 = 3 seconds) and pause while hovered.

       slideshows: [
         {
           title: "Hardware",          // optional label above the slideshow
           interval: 3000,             // optional, ms between slides
           aspect: "16/10",            // optional frame shape, e.g. "4/3", "1/1"
           fit: "cover",               // optional: "cover" (crop) or "contain"
           slides: [
             { src: "media/board.jpg", alt: "PCB top view", caption: "Rev B board" },
             { src: "media/demo.mp4", caption: "Video slides work too" },
           ],
         },
       ]
     ------------------------------------------------------------------ */
  projects: {
    school: [
      {
        name: "Handheld Game Console",
        start: "Jan 2025",
        end: "May 2025",
        for: "ECE 220 — Intro to Embedded Systems",
        description: "Mock description: what the project is, the goal, and the result.",
        contributions: [
          "Mock contribution: wrote the display driver and sprite engine.",
          "Mock contribution: designed the audio DAC circuit.",
        ],
        tags: ["C", "ARM Cortex-M", "SPI", "DAC"],
        links: [{ label: "GitHub", url: "#" }],
        people: [{ name: "Chris Park", role: "Lab partner" }],
        slideshows: [
          {
            slides: [
              { src: "media/placeholders/slide-1.svg", alt: "Placeholder", caption: "Mock caption for slide one" },
              { src: "media/placeholders/slide-2.svg", alt: "Placeholder", caption: "Mock caption for slide two" },
              { src: "media/placeholders/slide-3.svg", alt: "Placeholder", caption: "Mock caption for slide three" },
            ],
          },
        ],
      },
      {
        name: "Data Structures Visualizer",
        start: "Sep 2024",
        end: "Dec 2024",
        for: "ECE 210 — Software Design",
        description: "Mock description of a school software project.",
        contributions: ["Mock contribution: implemented the rendering pipeline.", "Mock contribution: wrote the test suite."],
        tags: ["C++", "Qt"],
        people: [
          { name: "Taylor Nguyen", role: "Teammate" },
          { name: "Jordan Brooks", role: "Teammate" },
        ],
        slideshows: [
          {
            title: "Screenshots",
            slides: [
              { src: "media/placeholders/slide-4.svg", alt: "Placeholder", caption: "Mock caption" },
              { src: "media/placeholders/slide-5.svg", alt: "Placeholder", caption: "Mock caption" },
            ],
          },
        ],
      },
    ],

    software: [
      {
        name: "Study Planner Web App",
        start: "Jun 2025",
        end: "Present",
        for: "Personal project",
        description: "Mock description of a personal software project.",
        contributions: ["Mock contribution: designed the scheduling algorithm.", "Mock contribution: built the full-stack app."],
        tags: ["Next.js", "TypeScript", "Supabase"],
        links: [
          { label: "Live demo", url: "#" },
          { label: "GitHub", url: "#" },
        ],
        people: [],
        slideshows: [
          {
            title: "Desktop",
            slides: [
              { src: "media/placeholders/slide-2.svg", alt: "Placeholder", caption: "Mock caption" },
              { src: "media/placeholders/slide-6.svg", alt: "Placeholder", caption: "Mock caption" },
            ],
          },
          {
            title: "Mobile",
            slides: [
              { src: "media/placeholders/slide-3.svg", alt: "Placeholder", caption: "Mock caption" },
              { src: "media/placeholders/slide-1.svg", alt: "Placeholder", caption: "Mock caption" },
            ],
          },
        ],
      },
      {
        name: "CLI Dev Tool",
        start: "Mar 2025",
        end: "Apr 2025",
        for: "Hackathon",
        description: "Mock description of a hackathon/personal tool.",
        contributions: ["Mock contribution: wrote the parser and plugin system."],
        tags: ["Rust"],
        people: [{ name: "Riley Chen", role: "Co-builder" }],
        slideshows: [
          {
            slides: [
              { src: "media/placeholders/slide-5.svg", alt: "Placeholder", caption: "Mock caption" },
              { src: "media/placeholders/slide-4.svg", alt: "Placeholder", caption: "Mock caption" },
              { src: "media/placeholders/slide-6.svg", alt: "Placeholder", caption: "Mock caption" },
            ],
          },
        ],
      },
    ],

    embedded: [
      {
        name: "Self-Balancing Robot",
        start: "Jul 2025",
        end: "Sep 2025",
        for: "Personal project",
        description: "Mock description of an embedded/hardware project.",
        contributions: [
          "Mock contribution: tuned a cascaded PID controller.",
          "Mock contribution: designed a custom motor-driver PCB in KiCad.",
        ],
        tags: ["ESP32", "PID", "KiCad", "IMU"],
        people: [],
        slideshows: [
          {
            title: "Hardware",
            slides: [
              { src: "media/placeholders/slide-1.svg", alt: "Placeholder", caption: "Mock caption" },
              { src: "media/placeholders/slide-3.svg", alt: "Placeholder", caption: "Mock caption" },
            ],
          },
          {
            title: "Testing",
            slides: [
              { src: "media/placeholders/slide-6.svg", alt: "Placeholder", caption: "Mock caption" },
              { src: "media/placeholders/slide-2.svg", alt: "Placeholder", caption: "Mock caption" },
            ],
          },
        ],
      },
      {
        name: "Weather Station Node",
        start: "Feb 2025",
        end: "Mar 2025",
        for: "Personal project",
        description: "Mock description of a low-power sensor node.",
        contributions: ["Mock contribution: brought average current draw down to N µA."],
        tags: ["nRF52", "BLE", "Low power"],
        people: [{ name: "Casey Morgan", role: "Enclosure design" }],
        slideshows: [
          {
            slides: [
              { src: "media/placeholders/slide-4.svg", alt: "Placeholder", caption: "Mock caption" },
              { src: "media/placeholders/slide-5.svg", alt: "Placeholder", caption: "Mock caption" },
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------
     TEACHING / MENTORSHIP
     ------------------------------------------------------------------ */
  teaching: [
    {
      organization: "Example State University — ECE Department",
      role: "Undergraduate Teaching Assistant",
      start: "Aug 2025",
      end: "Present",
      description: "Mock description: the course, how many students, and what the role involves.",
      contributions: [
        "Mock contribution: ran weekly lab sections for N students.",
        "Mock contribution: wrote new debugging guides for the lab manual.",
      ],
      people: [
        { name: "Dr. Example", role: "Professor" },
        { name: "Jamie Fox", role: "Co-TA" },
      ],
    },
    {
      organization: "Mock Robotics Outreach",
      role: "Mentor",
      start: "Sep 2024",
      end: "May 2025",
      description: "Mock description of a mentorship / outreach program.",
      contributions: [
        "Mock contribution: mentored a team of N high-school students through a competition season.",
        "Mock contribution: built a beginner curriculum for microcontrollers.",
      ],
      people: [{ name: "Avery Johnson", role: "Program lead" }],
    },
  ],
};
