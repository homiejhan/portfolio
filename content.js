/* =====================================================================
   PORTFOLIO CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit to fill in the site.
   Everything below is MOCK data so you can see how each section looks.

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
        { label: "Studying", value: "Major @ University" },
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
      intro: "Mock summary of your academic path: degree, focus areas, and anything that ties your coursework together.",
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
     ------------------------------------------------------------------ */
  education: {
    schools: [
      {
        name: "Example State University",
        degree: "B.S. Electrical & Computer Engineering",
        minor: "Minor in Computer Science",
        location: "City, State",
        start: "Aug 2024",
        end: "May 2028 (expected)",
        stats: [
          { label: "GPA", value: "3.95" },
          { label: "Credit hours", value: "64" },
          { label: "Semesters", value: "4 / 8" },
        ],
        summary:
          "Mock summary: concentration/technical core, honors programs, and the throughline of your coursework.",
        highlights: ["Dean's List", "Honors Program", "Mock Scholarship"],
      },
    ],
    newestFirst: true,
    semesters: [
      {
        term: "Fall 2024",
        label: "Year 1 · Semester 1",
        gpa: "4.00",
        hours: 16,
        summary: "Mock note about this semester: what you focused on or what stood out.",
        courses: [
          { code: "ECE 101", name: "Introduction to Electrical Engineering" },
          { code: "ECE 110", name: "Introduction to Computing" },
          { code: "MATH 151", name: "Differential & Integral Calculus" },
          { code: "PHYS 121", name: "Engineering Physics I" },
        ],
        highlights: ["Joined Mock Robotics Club"],
      },
      {
        term: "Spring 2025",
        label: "Year 1 · Semester 2",
        gpa: "3.90",
        hours: 17,
        summary: "Mock note about this semester.",
        courses: [
          { code: "ECE 210", name: "Software Design & Implementation I" },
          { code: "ECE 220", name: "Intro to Embedded Systems" },
          { code: "MATH 152", name: "Sequences, Series & Multivariable Calculus" },
          { code: "PHYS 122", name: "Engineering Physics II" },
        ],
        highlights: ["Dean's List"],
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
