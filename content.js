/* =====================================================================
   PORTFOLIO CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit to fill in the site.
   Education, Experience, and the School and Personal Software projects are real.
   Everything still labelled "Mock" is placeholder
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
    // template: true  shows a "Template" note on that part of the site.
    // Delete the line once the content there is real.
    contactLine: "Open to full-time roles starting in 2027.",   // line under "Let's build something" in the footer
    email: "justinhan7@utexas.edu",         // shown in footer / contact
    links: [
      { label: "GitHub", url: "https://github.com/homiejhan" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/justinhan7/" },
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
    badge: "Open to Full-Time Roles (New grad 2027)",   // small pill under the headline
    // Each string is one line of the big headline. The last line gets
    // the accent-coloured period automatically.
    headline: ["AI/ML, Systems,", "Firmware"],
    intro:
      "I love all things AI/ML, systems and hardware, and using them to solve real-world problems.",
    ctas: [
      { label: "View projects", href: "#/projects/school", primary: true },
      { label: "About me", href: "#about" },
    ],
    about: {
      // Add  template: true,  here to show a "Template" note on this section.
      heading: "A little about me",
      // Shown beside the quick facts
      paragraphs: [
        "I'm a senior at UT Austin studying Electrical and Computer Engineering, with a minor in Business Foundations. My coursework runs from computer architecture and embedded systems to signal processing and software.",
        "Most recently I was the engineering half of Periphery, a two-person startup. Right now my senior design team is building P.O.R.T.A.L., an artificial window that follows your head to show real depth, and I'm looking for full-time roles starting in 2027.",
      ],
      // Quick facts shown in the card beside the paragraphs
      facts: [
        { label: "Based in", value: "Austin, TX" },
        { label: "Studying", value: "Electrical & Computer Engineering @ UT Austin" },
        { label: "Focus", value: "AI/ML · Systems · Firmware" },
        { label: "Currently", value: "Senior @ UT Austin" },
      ],
      // Photos shown to the right of the facts and paragraphs.
      // position (optional, per slide) picks which part of a photo to keep
      // when the frame crops it, e.g. "center 90%" keeps the bottom.
      slideshows: [
        {
          title: "Snapshots",
          aspect: "4/3",
          slides: [
            { src: "media/about/black-canyon.webp", alt: "A selfie on a rocky ledge above a steep canyon and river", caption: "Black Canyon of the Gunnison National Park, Colorado" },
            { src: "media/about/zion.webp", alt: "Three hikers above a deep red-rock canyon", caption: "Zion National Park, Utah" },
            { src: "media/about/austin-marathon.webp", alt: "Two runners biting their finisher medals after the Austin Marathon", caption: "After the 2026 Austin Marathon" },
            { src: "media/about/youth-group.webp", alt: "A selfie with youth group students sitting in a circle", caption: "With students from my youth group" },
          ],
        },
      ],
      /* Sections shown as cards under the intro, two across.
         Each one:  { title, paragraphs: ["...", "..."] }
         To add pictures to a section, give it slideshows, written the same
         way as on a project:
           slideshows: [{ slides: [{ src: "media/about/hiking.jpg", caption: "..." }] }]  */
      sections: [
        {
          title: "Building and learning",
          paragraphs: [
            "On the technical side, what I enjoy most is working on personal projects. I really value learning, so I make time to pick up new skills. The projects I've finished are on the Projects page.",
          ],
        },
        {
          title: "Outside of engineering",
          paragraphs: [
            "I play sports and I play music, mostly guitar, piano and drums. I like exploring new places, whether that's a café, a restaurant, a study spot or somewhere local I haven't been yet. I also love to travel, usually to big cities or national parks, and I've made it to nine parks so far.",
          ],
        },
        {
          title: "Faith and community",
          paragraphs: [
            "I'm very involved in my local church community, taking part in fellowship and in activities for spiritual growth. My current ministry is Lifeway ATX at Austin Korean Presbyterian Church.",
          ],
        },
        {
          title: "Teaching and mentoring",
          paragraphs: [
            "I enjoy teaching and mentoring, and helping people work through problems. I tutor as a side job, and I volunteer as a Bible study teacher for our youth group and leader for our campus ministry.",
          ],
        },
      ],
    },
  },

  /* ------------------------------------------------------------------
     PAGE HEADINGS
     The big heading and intro line at the top of each tab.
       heading: the big title
       eyebrow: optional small label above the heading (leave it out, or
                make it the same as the heading, and no label is shown)
       card:    the line under this tab's name on the home page cards
     ------------------------------------------------------------------ */
  pages: {
    education: {
      heading: "Education",
      card: "Coursework, semester by semester",
      intro: "Electrical and Computer Engineering at The University of Texas at Austin, with a minor in Business Foundations.",
    },
    experience: {
      heading: "Experience",
      card: "Roles and impact",
      intro: "Startup work, internships and part-time roles, newest first.",
      // Buttons under the intro
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/justinhan7/" },
      ],
      // sort: false,   // uncomment to list roles in the order written below
    },
    projects: {
      heading: "Projects",
      card: "School projects and personal software",   // was "School, software and embedded builds"
      intro: "Senior design, course projects and labs, plus things I build on my own time.",
      // Labels + one-line blurbs for the three project tabs
      tabs: {
        school: { label: "For School", blurb: "Senior design, course projects and labs from my ECE classes." },
        software: { label: "Personal Software", blurb: "Apps and tools I designed and built on my own time." },
        // hidden: true takes the tab off the site (tab bar, menus, project count
        // and its address). Delete it to bring the tab back. The tab as it was is
        // kept on the embedded-projects-preview branch.
        // template: true marks the tab as placeholder content; delete it once the projects are real
        embedded: { label: "Personal Embedded", blurb: "Mock blurb: hardware, firmware, and robots built on my own time.", template: true, hidden: true },
      },
    },
    additional: {
      heading: "Additional Experiences",
      card: "Teaching, mentorship and more",
      intro: "Teaching, tutoring, mentoring and volunteering, plus an ambassador role. Current roles come first, then everything else from newest to oldest.",
    },
  },

  /* ------------------------------------------------------------------
     EDUCATION
     - schools:   the summary card(s) at the top
     - semesters: the semester-by-semester history (shown newest first
                  if newestFirst is true, otherwise in the order written)

     Each course:
       { code, name, hours, note, domains: [], description, skills: [] }
     Clicking a course opens its description ("What it covers") and its
     skills ("Skills I gained"). Leave both out for a plain row.
     `note` is a small tag on the row, e.g. "Audited".
     `domains` drive the filter bar above the timeline.
     A course can sit in more than one domain.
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
      "Circuits",
      "Math",
      "Business",
      "Design and Project",
      "Electives",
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
          { label: "GPA", value: "3.73" },
          { label: "UT credit hours completed", value: "125" },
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
            domains: ["Electives"],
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
            domains: ["Electives"],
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
            domains: ["Electives"],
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
            domains: ["Computer Architecture", "Embedded Systems"],
            hours: 3,
            description:
              "Boolean algebra; analysis and design of combinational and sequential logic circuits; state machine design with state tables and graphs; circuit simulation; applications to computer design; and hardware description languages and FPGAs.",
            skills: ["Combinational & sequential logic design", "Finite state machines", "HDL design & simulation", "FPGA implementation"],
          },
          {
            code: "ECE 333T",
            name: "Engineering Communication",
            domains: ["Design and Project"],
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
            domains: ["Electives"],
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
            hours: 3,
            description:
              "Advanced problem-solving methods and algorithm design principles, complexity analysis, the nature and handling of intractability, and the common classes of algorithms and their applications.",
            skills: ["Algorithm design", "Complexity analysis", "Reasoning about intractability", "Applying classic algorithm families"],
          },
          {
            code: "ECE 422C",
            name: "Software Design and Implementation II",
            domains: ["Software"],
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
            domains: ["Electives"],
            hours: 3,
            description:
              "A study of early Christian writings left out of the Christian Bible, examining narrative, religion and violence, gendered expectations, fantasy literature and religious authority, with an emphasis on disciplined methods of interpretation.",
            skills: ["Close reading & textual analysis", "Historical interpretation", "Analytical writing"],
          },
          {
            code: "PED 106C",
            name: "Beginning Pickleball",
            domains: ["Electives"],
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
            domains: ["Electives"],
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
            hours: 4,
            description:
              "The design of microcontroller-based embedded systems, interfacing from both the hardware and the software side, with applications in audio, data acquisition and communication systems.",
            skills: ["Microcontroller system design", "Hardware / software interfacing", "Data acquisition & audio I/O", "Debugging on real hardware"],
          },
          {
            code: "ECE 445S",
            name: "Real-Time Digital Signal Processing Laboratory",
            domains: ["Signal Processing", "Embedded Systems"],
            hours: 4,
            description:
              "Digital signal processing algorithms and their simulation and real-time implementation in audio and communication systems: filters, pulse shaping and matched filtering, modulation and demodulation, adaptive filters, carrier recovery, symbol synchronization, equalization, quantization and data conversion.",
            skills: ["Real-time DSP implementation", "Digital modulation & demodulation", "Matched & adaptive filtering", "Carrier recovery & symbol sync"],
          },
          {
            code: "ECE 351M",
            name: "Digital Signal Processing",
            domains: ["Signal Processing"],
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
        summary:
          "Senior year: engineering design, wireless communications and multithreaded programming, plus an audited graduate course on building LLM applications.",
        courses: [
          {
            code: "ECE 364D",
            name: "Introduction to Engineering Design",
            domains: ["Design and Project"],
            hours: 3,
            description:
              "An introduction to the engineering design process: assessing and documenting engineering problems and customer needs, gathering and verifying requirements, high-level system design, and writing and presenting design specifications, with attention to economic, environmental, ethical, safety and social issues and to effective teamwork.",
            skills: ["Requirements gathering & verification", "System-level design", "Design specifications", "Team project execution"],
          },
          {
            code: "ECE 471C",
            name: "Wireless Communications Laboratory",
            domains: ["Signal Processing"],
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
            domains: ["Design and Project"],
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
            domains: ["Design and Project"],
            hours: 4,
            description:
              "The second half of senior design: implementing the engineering system designed in the previous course, including design review, prototyping, project testing and design modifications; addressing economic, environmental, ethical, safety and social issues; documenting the work; publicly presenting the results; and working effectively in a team.",
            skills: ["Prototyping & system integration", "Design reviews & testing", "Technical documentation", "Team project delivery"],
          },
          {
            code: "ECE 361Q",
            name: "Requirements Engineering",
            domains: ["Software", "Design and Project"],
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
     The page sorts itself, so the order here doesn't matter:
       - roles whose end is "Present" go first, side by side under
         "Current roles"
       - everything else follows under "Previous roles", newest first
     (Set  sort: false  in pages.experience above to keep this order.)

     Each card starts compact: logo, company, role, dates and tags (your
     skills). Clicking it opens the rest: type, location, description,
     contributions, people and links.

     type:   "Internship" | "Full-time" | "Part-time" | "Contract" | anything
     logo:   image shown in the square tile beside the company name.
             Put the file in media/logos/. Leave it out and the tile
             shows the company's initials instead (set  initials: "AKPC"
             to choose them yourself).
     logoBg: tile colour behind the logo (default white)
     links:  [{ label, url }]  buttons at the bottom of the card
     people: [{ name, role, url }]
     ------------------------------------------------------------------ */
  experience: [
    {
      company: "Periphery",
      logo: "media/logos/periphery.svg",
      role: "Backend Developer / Market Analyzer",
      type: "Part-time",
      start: "Oct 2026",
      end: "Dec 2026",
      description:
        "Periphery is a two-person startup. Describe a change to your product in one sentence and it reads the code and history, walks every kind of user through the change, and shows where it breaks before anything is built. I was the engineering half.",
      contributions: [
        "Built a change-impact tool that checks feature plans and pull requests against a product's code, history and past decisions, then replays realistic user states to catch regressions before merge.",
        "Owned the backend: Next.js and TypeScript API routes, role-based access control, GitHub repository ingestion, and multi-provider LLM routing with fallback (OpenAI, Gemini, Mistral and others).",
        "Designed the data layer on PostgreSQL (a JSONB document store with GIN indexing, plus rate limiting) and a Playwright pipeline in GitHub Actions that records scenario videos.",
        "Built sign-in, private workspaces and the security around them, and tied every finding back to the file, pull request or issue behind it.",
      ],
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Playwright", "GitHub Actions", "LLM routing"],
      people: [
        { name: "Shraddha Patil", role: "Product and design", url: "https://www.tryperiphery.io/team" },
      ],
      links: [
        { label: "tryperiphery.io", url: "https://www.tryperiphery.io/" },
      ],
    },
    {
      company: "Handshake AI",
      logo: "media/logos/handshake.svg",
      logoBg: "#D3FB52",
      role: "AI Fellow, EE Expert",
      type: "Part-time",
      start: "Sep 2026",
      end: "Nov 2026",
      location: "Remote",
      description:
        "Handshake AI brings in subject-matter experts to test and improve frontier AI models. I was the electrical engineering expert, judging how well models reason through EE problems.",
      contributions: [
        "Evaluated frontier AI model outputs on electrical engineering problems and wrote expert feedback to improve technical reasoning and accuracy.",
        "Authored and verified tasks spanning digital logic, embedded systems, circuit analysis, and signal processing and control.",
        "Reviewed responses for technical correctness, safety and reliability against engineering standards.",
      ],
      tags: ["AI evaluation", "Digital logic", "Embedded systems", "Circuit analysis", "Signal processing"],
    },
    {
      company: "SailPoint",
      logo: "media/logos/sailpoint.png",
      role: "Growth Strategy Intern",
      type: "Internship",
      start: "Jun 2026",
      end: "Aug 2026",
      location: "Austin, TX",
      description:
        "SailPoint is an identity security company based in Austin. I spent the summer on the Growth Strategy team, building AI agents and internal tools for market research and reporting.",
      contributions: [
        "Built AI agents for deep research, competitive data scraping and real-time monitoring of market events, giving the Growth Strategy team insight into which opportunities to pursue.",
        "Developed a local software application that automates business case presentations and product performance reports, improving efficiency by 250%.",
        "Integrated REST APIs and applied prompt engineering techniques to support agent design and software functionality.",
      ],
      tags: ["AI agents", "REST APIs", "Prompt engineering", "Market research"],
    },
    {
      company: "The Global Career Accelerator",
      logo: "media/logos/career-accelerator.png",
      logoBg: "#262626",
      role: "SQL and Python Trainee",
      type: "Part-time",
      start: "Aug 2025",
      end: "Nov 2025",
      location: "Remote",
      description:
        "A remote data program where I trained in SQL and Python by working through real-world datasets from several industries.",
      contributions: [
        "Analyzed real-world datasets using Python and SQL in Jupyter Notebook.",
        "Built interactive visualizations with Plotly to communicate insights.",
        "Identified behavioral patterns and trends across multiple industry datasets.",
      ],
      tags: ["Python", "SQL", "Jupyter Notebook", "Plotly"],
    },
    {
      company: "ChurchSearch",
      logo: "media/logos/churchsearch.png",
      role: "Web Development Intern",
      type: "Internship",
      start: "Jul 2024",
      end: "Aug 2024",
      location: "Austin, TX",
      description:
        "ChurchSearch is a website for finding a church. I worked on its front end as a summer intern.",
      contributions: [
        "Developed a size filtering feature for the church search.",
        "Built the visuals and routing for the site's \"About Us\" page.",
      ],
      tags: ["TypeScript", "Git", "GitHub"],
    },
  ],

  /* ------------------------------------------------------------------
     PROJECTS  (three tabs: school / software / embedded)

     slideshows: a project can have any number of slideshows, and each
     slideshow can have any number of slides. Slides auto-advance every
     `interval` ms (default 3000 = 3 seconds) and pause while hovered.
     Clicking a slide opens it full size.

       slideshows: [
         {
           title: "Hardware",          // optional label above the slideshow
           interval: 3000,             // optional, ms between slides
           aspect: "16/10",            // optional frame shape, e.g. "4/3", "1/1"
           width: 320,                 // optional: cap the width in px (for portrait video)
           fit: "cover",               // optional: "cover" (crop) or "contain"
           position: "top",            // optional: which part to keep when cropping
                                       //   (good for screenshots; default "center")
           slides: [
             { src: "media/board.jpg", alt: "PCB top view", caption: "Rev B board" },
             { src: "media/demo.mp4", poster: "media/demo.jpg", caption: "Video slides work too (they play muted, on a loop)" },
           ],
         },
       ]
     ------------------------------------------------------------------ */
  projects: {
    /* School projects. Sources for the text:
         P.O.R.T.A.L.       the team's system design report (Dec 2026) and the browser prototype
         3D Rasterization   the team's final report and the project repository
         Alarm clock        the Lab 3 firmware
         4-mode counter     the Lab 6 report
         LC-3b labs         the Lab 5 and Lab 6 simulators and the Lab 5 design notes
       Lab code and lab solutions are deliberately not linked or shown, and the
       two LC-3b diagrams are original drawings, not the course's figures. */
    school: [
      {
        name: "P.O.R.T.A.L.",
        start: "Aug 2026",
        end: "Present",
        for: "ECE 364D / ECE 464 — Senior Design Project",
        description:
          "P.O.R.T.A.L. is an artificial window for rooms that don't have a real one. A camera tracks where your head is, and the display redraws its image for that exact viewpoint, so near objects slide past far ones the way they do through glass. It will have two modes: a virtual 3D scene, and a live two-way video call in which each person's movement slides the other unit's camera along a motorized rail. This is a work in progress: the design is done and the proof of concept works, and the two physical units get built in spring 2027.",
        contributions: [
          "Built the browser proof of concept the team used to test the idea: Three.js with an off-axis projection that follows the viewer's eyes, tracked by MediaPipe from a laptop webcam, plus a mouse mode for checking the geometry without a camera.",
          "Wrote five test scenes with every object at a known distance behind the glass, and 154 unit tests covering the projection math, the tracking filters and the scenes.",
          "Worked on the mechanical control firmware during the fall risk-reduction phase, and lead the stepper-motor driver and the first design of the camera slide for the spring build.",
          "Co-wrote the system design and test plan against targets of 1280×720 at 60 frames per second and a 20 ms response to head movement.",
        ],
        tags: ["Three.js", "MediaPipe", "Computer vision", "Off-axis projection", "Stepper motors", "Jetson AGX Xavier"],
        people: [
          { name: "Samuel Tamayo", role: "Project lead, electronics and performance" },
          { name: "Aaron Cheng", role: "Camera, tracking and enclosure" },
          { name: "Arsen Iman", role: "Renderer and communication firmware" },
        ],
        slideshows: [
          {
            title: "Browser proof of concept",
            slides: [
              { src: "media/projects/portal/studio.webp", alt: "A tiled room behind the screen with hanging spheres, a pillar and a target", caption: "Studio: the room is drawn from the viewer's position, and the target sits in front of the glass" },
              { src: "media/projects/portal/aquarium.webp", alt: "An aquarium scene with fish, grass and rocks", caption: "Aquarium: fish, grass and rocks at depths from 1 cm to 60 cm behind the glass" },
              { src: "media/projects/portal/colonnade.webp", alt: "A long stone colonnade seen through a wall opening", caption: "Colonnade: identical columns every 4 m, running 60 m back" },
              { src: "media/projects/portal/mountains.webp", alt: "A lake and mountain ranges seen through a window with a plant on the sill", caption: "Mountains: a plant on the sill, a wind chime, then a lake and ranges kilometres away" },
              { src: "media/projects/portal/space.webp", alt: "Rocks, a satellite and a ringed planet seen through a porthole", caption: "Space: a porthole with rocks, a satellite and a ringed planet behind it" },
              { src: "media/projects/portal/labels.webp", alt: "The studio scene with distance labels on each object and a readout panel", caption: "Distance labels show how far back each object sits and how much of your head movement it follows" },
            ],
          },
        ],
      },
      {
        name: "3D Rasterization Engine",
        start: "Fall 2026",
        for: "ECE 379K — Multithreaded Programming, Architecture and Tools",
        description:
          "Rasty is a 3D rasterization engine built from scratch: it loads a 3D model and draws it as a 2D image, with a camera you can orbit and zoom. It has two renderers that share the same math, one that runs on the CPU and one that runs on the GPU with CUDA. The goal was to show what parallel hardware buys you: draw a million-triangle model at full HD at least 20 times faster on the GPU than on a single CPU thread, with the two images indistinguishable.",
        contributions: [
          "Wrote the asset converter that prepares models for the renderers: it reads OBJ and PLY files, splits faces into triangles, merges duplicate vertices, fills in missing normals and writes a binary mesh that loads without parsing any text.",
          "Designed the binary mesh layout shared by the converter and both renderers.",
          "Worked on the CPU reference renderer that the GPU version is measured against.",
          "Wrote the test suites for the converter and the CPU renderer, covering edge coverage with no gaps or overlaps, clipping, depth ordering and back-face culling.",
        ],
        tags: ["C++", "CUDA", "Python", "pybind11", "CMake", "GoogleTest"],
        links: [
          { label: "GitHub", url: "https://github.com/emouwugirl/3D-Rasterization-" },
        ],
        people: [
          { name: "Esther Liu", role: "Math core and renderer interface" },
          { name: "Arsen Iman", role: "GPU kernels and integration" },
          { name: "Joy Chen", role: "GUI and GPU pipeline" },
        ],
        slideshows: [
          {
            title: "The app, stage by stage",
            aspect: "3/2",
            slides: [
              { src: "media/projects/rasty/settings.png", alt: "Rasty settings page with a model path and CPU or GPU renderer choice", caption: "Start: pick a model file and choose the CPU or GPU renderer" },
              { src: "media/projects/rasty/scene.png", alt: "A teapot model rendered in the Rasty viewer", caption: "The model opens in the viewer, with the frame time broken down by stage underneath" },
              { src: "media/projects/rasty/orbit.png", alt: "The teapot seen from a different angle", caption: "Drag to orbit around the model" },
              { src: "media/projects/rasty/zoom-timing.png", alt: "The teapot zoomed in, with a timing result below", caption: "Scroll to zoom; the timing button measures the current view at 1920×1080" },
              { src: "media/projects/rasty/single-thread.png", alt: "The same view rendered on a single CPU thread with its timing", caption: "Unticking \"All CPU cores\" gives the single-thread reference the GPU is compared against" },
            ],
          },
        ],
      },
      {
        name: "Hard-to-Disable Alarm Clock",
        start: "Feb 2026",
        for: "ECE 445L — Embedded Systems Design Laboratory",
        description:
          "An alarm clock on a TM4C123 microcontroller that you can't silence half asleep. When the alarm goes off, the only way to stop it is to solve a randomly generated multiplication problem on an on-screen keypad. It shows the time on a colour LCD as a digital readout or an analog clock face, and everything is driven with a joystick and one button.",
        contributions: [
          "A menu on the LCD for setting the time, setting the alarm and choosing the digital or analog face, navigated with an analog joystick read through the ADC.",
          "A 1 kHz timer interrupt keeps the time, while all LCD drawing stays in the main loop so the interrupt stays short.",
          "The analog face is a bitmap with the second, minute and hour hands redrawn once a second.",
          "The alarm drives a speaker through a MOSFET and keeps sounding until the right answer is entered; a wrong answer clears the entry and the alarm carries on.",
        ],
        tags: ["C", "TM4C123", "ST7735R LCD", "ADC", "Timer interrupts", "KiCad"],
        people: [
          { name: "Lucy", role: "Lab partner" },
        ],
        slideshows: [
          {
            title: "Demo",
            aspect: "9/16",   // portrait phone video
            width: 320,       // keeps the tall frame from filling the whole column
            slides: [
              {
                type: "video",
                src: "media/projects/alarm/demo.mp4",
                poster: "media/projects/alarm/demo-poster.webp",
                alt: "The alarm clock running on a breadboard with its colour LCD",
                caption: "The menu and digital clock, the alarm going off with the keypad challenge to stop it, then the analog face",
              },
            ],
          },
        ],
      },
      {
        name: "Pipelined LC-3b",
        start: "Fall 2025",
        for: "ECE 460N — Computer Architecture (Lab 6)",
        description:
          "The goal of this lab was to turn the LC-3b computer into a five-stage pipeline (fetch, decode, execute, memory and store result) in a cycle-level simulator written in C, and to keep programs correct when the instructions in flight depend on each other. The pipeline has no forwarding, so every conflict is solved by making the right stages wait.",
        contributions: [
          "Data dependencies: decode compares the registers and condition codes an instruction needs against what the instructions ahead of it are about to write. On a match it holds fetch and decode and sends a bubble (an empty slot) down the pipeline until the value has been written.",
          "Branches, jumps and traps: these resolve in the memory stage, so fetch stops bringing in new instructions while one is in flight, then loads the PC with the target once it is known.",
          "Cache misses: a data-cache miss freezes the three stages behind it, and an instruction-cache miss sends a bubble into decode.",
          "Went beyond the lab and added exceptions: an unknown opcode is caught in decode and an unaligned access in execute, then carried to the memory stage, which discards the younger instructions, saves the PC and status, and jumps through the vector table.",
        ],
        tags: ["C", "Computer architecture", "Pipelining", "Hazard handling", "Caches"],
        slideshows: [
          {
            title: "System design",
            slides: [
              { src: "media/projects/lc3b/lab6-design.webp", alt: "Diagram of the five pipeline stages and the four situations that make them wait", caption: "The five stages, and how each kind of conflict is handled" },
            ],
          },
        ],
      },
      {
        name: "LC-3b with Virtual Memory, Interrupts and Exceptions",
        start: "Fall 2025",
        for: "ECE 460N — Computer Architecture (Lab 5)",
        description:
          "The goal of this lab was to give a simulated LC-3b computer what an operating system needs from its hardware: interrupts, exceptions, separate user and supervisor modes, and virtual memory, so that every address a program uses is translated through a page table. I designed the extra hardware, wrote the microcode for it and built it into a cycle-level simulator in C.",
        contributions: [
          "Address translation: the five places where the machine touches memory all divert into one shared routine. A new register remembers which state to return to, so the same microcode serves fetches, loads and stores.",
          "Inside the routine: find the page table entry, check it, mark the page as referenced (and modified, on a write), then build the physical address from the frame number and the page offset.",
          "Exceptions: an unaligned access is caught before translation starts. Protection violations and page faults are caught while checking the page table entry, with the next-state logic wired so protection always wins when both occur.",
          "Interrupts and exceptions share one entry sequence: switch to the supervisor stack if coming from user mode, save the status register and PC, and jump through the vector table. A timer interrupt runs a handler that clears every page's referenced bit.",
          "Kept the new registers off the shared bus so that several can update in the same cycle.",
        ],
        tags: ["C", "Computer architecture", "Microcode", "Virtual memory", "Interrupts and exceptions"],
        slideshows: [
          {
            title: "System design",
            slides: [
              { src: "media/projects/lc3b/lab5-design.webp", alt: "Diagram of the address translation routine and the shared path for interrupts and exceptions", caption: "My design: one shared translation routine, and one path for every interrupt and exception" },
            ],
          },
        ],
      },
      {
        name: "4-Mode Counter",
        start: "Apr 2025",
        for: "ECE 316 — Digital Logic Design",
        description:
          "A four-mode counter in Verilog on a Basys 3 FPGA board. It counts in hundredths of a second on the four-digit seven-segment display, between 00.00 and 99.99. The four modes are counting up or down, starting either from the end of the range or from a value set on the board's switches.",
        contributions: [
          "Designed the state machine and datapath: four cascaded decimal digit counters with carry and borrow between them, selected by a two-bit mode.",
          "Wrote the Verilog, including a clock divider for the 10 ms tick, edge detection so one button press starts or stops the count exactly once, and a time-multiplexed driver for the display.",
          "Wrote the pin constraints and generated the bitstream for the board.",
        ],
        tags: ["Verilog", "FPGA", "Basys 3", "Vivado", "State machines"],
        people: [
          { name: "Ryan Kehtar-Navaz", role: "Lab partner" },
        ],
      },
    ],

    software: [
      {
        name: "Focus",
        start: "Apr 2026",
        end: "Present",
        for: "Personal project",
        description:
          "A one-page daily planner that runs in the browser and installs like an app: timers, task lists, daily routines, a calendar, a budget and an email digest, kept in sync across your devices.",
        contributions: [
          "Built the web app in plain JavaScript with no framework, as an installable PWA that keeps working offline.",
          "Wrote the cross-device sync on Firebase, with a three-way merge so edits made on two devices at once are both kept, and fuzz tests that exercise it.",
          "Added a budget that can read bank balances through Plaid, behind a small Cloudflare Workers relay that keeps the keys secret and stores nothing.",
          "Set up a morning email digest: a scheduled GitHub Actions job reads Gmail, summarizes it with a small open model running on the runner, and delivers suggested tasks to every device.",
          "Shipped Focus Overlay, an Electron app for Mac that floats the timers and today's tasks above every window.",
        ],
        tags: ["JavaScript", "PWA", "Firebase", "Plaid", "Cloudflare Workers", "Electron", "GitHub Actions", "Python"],
        links: [
          { label: "Open Focus", url: "https://homiejhan.github.io/worky/" },
          { label: "GitHub", url: "https://github.com/homiejhan/worky" },
        ],
        people: [],
        slideshows: [
          {
            position: "top",
            slides: [
              { src: "media/projects/focus/home.webp", alt: "Focus home page with timers, alerts and today's tasks", caption: "Home: the day at a glance, with timers down the side" },
              { src: "media/projects/focus/overlay.webp", alt: "Focus Overlay panel with timers and today's tasks", caption: "Focus Overlay for Mac: timers and today's tasks, floating above your other windows" },
              { src: "media/projects/focus/lists.webp", alt: "Focus task lists grouped by day", caption: "Lists: dated tasks, day by day" },
              { src: "media/projects/focus/calendar.webp", alt: "Focus week calendar with shifts and study blocks", caption: "Calendar: shifts, study blocks and what they pay" },
              { src: "media/projects/focus/templates.webp", alt: "Focus template picker", caption: "Templates: starting setups for timers, daily lists and calendar blocks" },
              { src: "media/projects/focus/bank.webp", alt: "Focus bank accounts settings with balances and transactions", caption: "Budget: bank balances and transactions read through Plaid (sandbox data shown)" },
              { src: "media/projects/focus/phones.webp", alt: "Focus on a phone: home, calendar and budget screens", caption: "The same app on a phone: home, calendar and budget" },
            ],
          },
        ],
      },
      {
        name: "Slomp",
        start: "Sep 2026",
        end: "Present",
        for: "Personal project",
        description:
          "A deal finder for Texas. Pick a city and what you're shopping for, and it lists the deals at nearby stores over the next 7 days, the biggest discounts online, and the sales running at online stores, all read from public sources.",
        contributions: [
          "Built the Python pipeline that reads retailers' weekly ads, restaurant promotions and deal-site feeds and turns them into dated, located deals across 13 industries and 1,256 Texas places.",
          "Designed a serverless version for GitHub Pages: a scheduled job refreshes the data every 6 hours, and every search runs in the visitor's browser.",
          "Checked accuracy against the original sources with 2,000 live tests over ten rounds, passing 98.4%, and added a regression test for each bug they found.",
          "Built the search page: keyword search, five tabs of results, sorting, a guided tour, and a shareable card of saved deals.",
        ],
        tags: ["Python", "FastAPI", "JavaScript", "GitHub Actions", "GitHub Pages", "pytest"],
        links: [
          { label: "Open Slomp", url: "https://homiejhan.github.io/slomp/" },
          { label: "GitHub", url: "https://github.com/homiejhan/slomp" },
        ],
        people: [],
        slideshows: [
          {
            position: "top",
            slides: [
              { src: "media/projects/slomp/home.webp", alt: "Slomp search form with city, distance and categories", caption: "Search by city, distance and what you're shopping for" },
              { src: "media/projects/slomp/near.webp", alt: "Slomp results: store deals near Austin with photos and discounts", caption: "Near you: this week's store-ad deals within 25 miles of Austin" },
              { src: "media/projects/slomp/details.webp", alt: "Slomp deal details with price, dates and links", caption: "A deal's details: price, dates, distance and a link to the ad" },
              { src: "media/projects/slomp/regulars.webp", alt: "Slomp weekly specials listed by day", caption: "Regulars: weekly specials by day, marked when the company's own site confirms them" },
              { src: "media/projects/slomp/stores.webp", alt: "Slomp online stores with current sales", caption: "Stores: online stores with a sale on right now" },
              { src: "media/projects/slomp/your-card.webp", alt: "Slomp share card listing saved deals", caption: "Your card: saved deals as one picture to share or save" },
            ],
          },
        ],
      },
      {
        name: "TutorAssist",
        start: "Oct 2026",
        end: "Present",
        for: "Personal project",
        description:
          "A tutoring-prep assistant that runs on your own computer. Before each session it reads the calendar, the student's record and the tutor's own textbooks, then writes a guided worksheet, a quiz and answer keys as typeset PDFs. Afterwards it grades the quiz and writes homework. It keeps working without internet, using its own library of 599 lessons.",
        contributions: [
          "Built the local web app in Python with FastAPI: a schedule, a student roster with a map of each subject in teaching order, each session's documents as tiles, and a chat for requesting changes.",
          "Used Claude Code as the engine that writes each document, with the tutor's textbooks indexed so topics and worked examples follow the book.",
          "Typeset the worksheets with LaTeX, with graphs, geometry and physics diagrams and 3-D calculus solids drawn by the app, and every answer checked twice before it is written down.",
          "Made it work fully offline: fixed rules read chat requests, build worksheets from about 6,000 checked problems and exact-answer generators, and grade quizzes with exact math, asking the tutor about any answer they can't mark for certain. An optional local model through Ollama handles what the rules can't, and a problem it writes is kept only once its answer is confirmed.",
          "Wrote a one-command installer that sets up Python, Claude Code and LaTeX without an admin password, plus a morning job that preps the day's sessions by itself and makes them offline if there's still no connection an hour before.",
        ],
        tags: ["Python", "FastAPI", "Claude Code", "LaTeX", "SymPy", "Ollama", "PyMuPDF"],
        links: [{ label: "GitHub", url: "https://github.com/homiejhan/TutorAssist" }],
        people: [],
        slideshows: [
          {
            position: "top",
            slides: [
              { src: "media/projects/tutorassist/desk.webp", alt: "TutorAssist with a student selected", caption: "A student's session: documents as tiles, the chat, and a worksheet open for editing" },
              { src: "media/projects/tutorassist/worksheet.webp", alt: "First page of a guided worksheet on factoring", caption: "The first page of a guided worksheet it wrote" },
              { src: "media/projects/tutorassist/session.webp", alt: "TutorAssist session view before prep", caption: "A session before prep: the five documents to make, and a chat for requesting changes" },
              { src: "media/projects/tutorassist/students.webp", alt: "TutorAssist student record with topics to cover", caption: "A student's record: what to cover next, in order, with strengths and weaknesses" },
              { src: "media/projects/tutorassist/library.webp", alt: "TutorAssist library of textbooks and book keys", caption: "Library: the tutor's textbooks, with a default book for each subject" },
              { src: "media/projects/tutorassist/setup.webp", alt: "TutorAssist first-run setup card", caption: "First-run setup: name, time zone, calendar link and when the morning prep runs" },
            ],
          },
        ],
      },
      {
        name: "Practice Room",
        start: "Nov 2026",
        end: "Present",
        for: "Personal project",
        description:
          "A live whiteboard for one-on-one tutoring. The tutor opens a room, the student joins from a link with just a name, and both write on the same board. Claude writes practice questions on request and grades the student's work when the tutor draws a box around it.",
        contributions: [
          "Built the shared whiteboard in React and TypeScript: pen, highlighter, eraser, a math keyboard, text labels, live cursors, pictures and PDF pages, with stylus support for tablets.",
          "Let students join without an account: the server issues a signed guest pass for one room, so a name-only student can write there and nowhere else.",
          "Designed the grading flow: the boxed region goes to Claude as an image of the handwriting plus the typed math as exact LaTeX, alongside an answer key only the tutor can read.",
          "Turned each session into a printable worksheet, compiled to PDF with LaTeX, with graphs, geometry figures and tables drawn by a parser and layout of my own.",
        ],
        tags: ["TypeScript", "React", "Vite", "Cloudflare Workers", "DeepSpace SDK", "Claude", "LaTeX"],
        links: [
          { label: "Open Practice Room", url: "https://practiceroom.app.space" },
          { label: "GitHub", url: "https://github.com/homiejhan/practiceroom" },
        ],
        people: [],
        // Only the public landing page so far: add board screenshots here.
        slideshows: [
          {
            position: "top",
            slides: [
              { src: "media/projects/practiceroom/landing.webp", alt: "Practice Room landing page with a still of the board", caption: "The landing page, with a still of the board: a question, handwritten work and the check" },
            ],
          },
        ],
      },
      {
        name: "RinseNRepeat",
        start: "Dec 2026",
        end: "Present",
        for: "Personal project",
        description:
          "A desktop app that automates repetitive tasks by recording your mouse clicks once and replaying them. A small window stays on top of everything: F5 records where, when and with which button you click, and F6 replays the routine a set number of times or until you stop it, with a pause between runs.",
        contributions: [
          "Built it in Python with Tkinter and pynput: an always-on-top window, rebindable global hotkeys, and a recorder that saves each click's position, timing, button, hold time and release point, so drags replay too.",
          "Wrote a player that keeps the recorded timing at any playback speed, keeps double clicks working, and stops the moment you move the mouse.",
          "Made it work on Windows, macOS and Linux, from display scaling on Windows to double clicks on a Mac, and saved every recording as a plain JSON file.",
          "Set up GitHub Actions that build a downloadable app for each system at every release, and a replay test that drives the real app with its hotkeys over a test page in Chrome, on a Mac and on Linux, checking every click lands within 3 pixels and 60 ms.",
        ],
        tags: ["Python", "Tkinter", "pynput", "PyInstaller", "GitHub Actions", "Playwright"],
        links: [
          { label: "Download", url: "https://github.com/homiejhan/RinseNRepeat/releases" },
          { label: "GitHub", url: "https://github.com/homiejhan/RinseNRepeat" },
        ],
        people: [],
        slideshows: [
          {
            position: "top",
            slides: [
              { src: "media/projects/rinsenrepeat/replaying.webp", alt: "RinseNRepeat window on top of its test page while it replays", caption: "Replaying over the test page: the window stays on top and shows the run" },
              { src: "media/projects/rinsenrepeat/repeat.webp", alt: "The Start repeating prompt", caption: "Before it repeats: which recording, how many times, and the wait between runs" },
              { src: "media/projects/rinsenrepeat/settings.webp", alt: "RinseNRepeat settings", caption: "Settings: hotkeys, movement recording, repeat defaults, speed and the window" },
              { src: "media/projects/rinsenrepeat/results.webp", alt: "Test page results with every test passed", caption: "The test page after a replay: every click and drag landed on target, within 1 ms" },
            ],
          },
        ],
      },
      {
        name: "LocalMirror",
        start: "Jan 2027",
        end: "Present",
        for: "Personal project",
        description:
          "A Mac app that shows an iPhone's screen in a window over a local connection, with no internet and no cable. The Mac acts as an AirPlay screen, so the iPhone needs no app: choose LocalMirror under Screen Mirroring, and its screen and sound appear on the Mac with its real clock and battery still showing. Screen mirroring normally needs both devices on the same Wi-Fi network. LocalMirror connects them radio to radio instead, over the peer-to-peer Wi-Fi link AirDrop uses, so it works with no router and no internet. It skips Bluetooth, which is too slow for live video.",
        contributions: [
          "Built the Mac app in Swift and SwiftUI around UxPlay's AirPlay library: it shows up as an AirPlay screen, asks a new iPhone for a code, and remembers the iPhones it knows.",
          "Decoded the iPhone's video in real time with VideoToolbox and played its sound through AVAudioEngine, in a window that takes the iPhone's shape and turns when it turns.",
          "Kept it off the cable on purpose: over USB, macOS makes the iPhone show 9:41 and a full battery, so mirroring runs over Wi-Fi, through a shared network or directly between the devices.",
          "Started LocalMirror's own link for a companion iPhone app (unfinished, no video yet): direct Wi-Fi the way AirDrop works, never cellular, and encrypted with a 256-bit key the iPhone scans from a QR code on the Mac.",
        ],
        tags: ["Swift", "SwiftUI", "AirPlay", "VideoToolbox", "Network framework", "CryptoKit"],
        links: [{ label: "GitHub", url: "https://github.com/homiejhan/LocalMirror" }],
        people: [],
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
     ADDITIONAL EXPERIENCES
     Teaching, mentorship, leadership, volunteering and anything else
     that doesn't fit under Experience.
     Same compact cards and automatic ordering as Experience, and the same
     fields, with `organization` in place of `company`: logo, logoBg, role,
     type, start, end, location, description, contributions, tags, people,
     links. With no logo the tile shows the organization's initials.
     ------------------------------------------------------------------ */
  additional: [
    /* Sources: the resume, and the notes sent with it. LinkedIn needs a
       sign-in to read, so entries marked CONFIRM are missing details that
       only it (or you) can fill in. */
    {
      organization: "Autodesk",
      logo: "media/logos/autodesk.svg",
      role: "Design and Make Ambassador",
      type: "Part-time",
      start: "Jun 2025",
      end: "Present",
      location: "Austin, TX",
      description:
        "Student ambassador for Autodesk at UT Austin, introducing other students to Autodesk Fusion and CAD through workshops, demos and outreach.",
      contributions: [
        "Led workshops and campus outreach events promoting Autodesk Fusion and CAD tools.",
        "Grew Autodesk Fusion adoption on campus by about 100 new student downloads in one semester.",
        "Represented Autodesk at tabling events, technical demos and peer training sessions.",
      ],
      tags: ["Autodesk Fusion", "CAD", "Workshops", "Outreach"],
    },
    {
      organization: "Superprof",
      role: "Private Math Tutor",
      type: "Part-time",
      start: "Dec 2024",
      end: "Present",
      location: "Remote",
      description:
        "One-on-one math tutoring through Superprof, mostly calculus and higher-level math.",
      contributions: [
        "Tutor 7 students right now, and more than 15 in total.",
        "Every one of my past students finished with an A- or higher.",
        "Earned Superprof's Tutor Ranking status from my results and student reviews.",
      ],
      tags: ["Calculus", "Math tutoring", "One-on-one teaching"],
    },
    {
      organization: "Lifeway ATX",
      role: "Small Group Leader and Prayer Ministry Leader",
      type: "Volunteer",
      start: "Aug 2025",
      end: "Present",
      location: "Austin, TX",
      description:
        "Leadership roles in Lifeway ATX, the college ministry at Austin Korean Presbyterian Church: I lead a small group and help lead its prayer ministry.",
      contributions: [
        "Lead a small group of about 10 students.",
        "Organize monthly praise and prayer nights for about 150 students.",
      ],
      tags: ["Leadership", "Small groups", "Event planning"],
    },
    {
      organization: "Austin Korean Presbyterian Church",
      initials: "AKPC",
      role: "Youth Group Bible Study Teacher and Mentor",
      type: "Volunteer",
      start: "Sep 2025",
      end: "Present",
      location: "Austin, TX",
      description:
        "I teach Bible study for the youth group at Austin Korean Presbyterian Church and mentor high school students.",
      contributions: [
        "Teach Bible study for the youth group.",
        "Mentored a praise team of 25 high school students.",
      ],
      tags: ["Teaching", "Mentorship"],
    },
    {
      organization: "Kodely",
      role: "STEM Instructor (Physics)",
      type: "Part-time",
      start: "Feb 2026",
      end: "Mar 2026",
      location: "Round Rock, TX",
      description:
        "Taught an after-school physics club for about 10 students, twice a week.",
      contributions: [
        "Prepared and led hands-on physics experiments for each session.",
        "Kept parents up to date on what their students were learning.",
      ],
      tags: ["Physics", "STEM education", "Hands-on experiments"],
    },
    {
      organization: "Varsity Tutors",
      role: "Math Tutor",
      type: "Part-time",
      start: "Oct 2023",
      end: "Jun 2024",
      description:
        "One-on-one math tutoring through Varsity Tutors in pre-calculus and AP Calculus AB and BC.",
      tags: ["Pre-calculus", "AP Calculus AB / BC", "Math tutoring", "One-on-one teaching"],
    },
  ],
};
