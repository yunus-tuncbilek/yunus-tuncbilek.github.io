export const siteConfig = {
  name: "Yunus Tuncbilek",
  title: "Software Engineer",
  description: "Portfolio website of Yunus Tuncbilek",
  accentColor: "#1d4ed8",
  accentColorDark: "#60a5fa",
  social: {
    email: "yunust418@gmail.com",
    linkedin: "https://www.linkedin.com/in/yunus-tuncbilek-5ab13a318/",
    github: "https://github.com/yunus-tuncbilek",
  },
  aboutMe:
    "Backend and optimization engineer with 2+ years of full-time SDE " +
    "experience; Yale CS & Math grad who recognized that a long-standing " +
    "problem in US Census employment data was really a linear program — " +
    "the Gurobi solver I built cut per-year runtime from over two days to " +
    "twenty minutes (~150x speedup), replaced the field's approximate " +
    "method with exact solutions, and produced a dataset now used across " +
    "spatial economics. Also shipped an open-source C++/ROS " +
    "computer-vision wrapper on pre-release social robotics hardware, and " +
    "spent two years teaching competition-level algorithms after graduate " +
    "work in analytic number theory. Currently building RAG-powered " +
    "tutoring tools; targeting SDE roles in backend systems and " +
    "large-scale optimization.",
  skills: [
    "Python",
    "Java",
    "C++",
    "C",
    "JavaScript",
    "SQL",
    "Retrieval-Augmented Generation (RAG)",
    "GraphRAG",
    "LLM Application Architecture",
    "Serverless/FaaS",
    "Containers",
    "VMs",
    "Google Cloud Platform",
    "Node.js",
    "Robot Operating System (ROS)",
    "OpenCV",
    "Gurobi",
    "MySQL",
    "Data Structures & Algorithms",
    "Code Reviews",
    "Git",
    "Linear Programming",
    "Optimization",
    "Extremal Graph Theory",
    "Number Theory",
  ],
  projects: [
    {
      name: "US Census Employment Data Recovery Solver",
      description:
        "Linear programming solver in Python/Gurobi recovering the ~60% of " +
        "US Census county-industry employment cells suppressed for " +
        "confidentiality, using the data's nested geographic and industry " +
        "hierarchies as constraints. Cut per-year runtime from two days to " +
        "twenty minutes; produced the first dataset with fully imputed " +
        "values for every suppressed cell across all years of the County " +
        "Business Patterns (1975-2016) — a complete, research-ready panel " +
        "now used by 250+ academic researchers in spatial and labor " +
        "economics.",
      note: "In support of the research of Eckert, Fort, Schott & Yang (Yale, Dartmouth, Columbia)",
      link: "https://www.nber.org/papers/w26632",
      skills: ["Python", "Gurobi", "Linear Programming", "HPC"],
    },
    {
      name:
        "LLM Instructor Platform — course-grounded AI tutors " +
        "(Math-Mate, Legal Tutor)",
      description:
        "Gave Turkish law students their first AI tutor grounded in " +
        "their own print textbooks. Teachers upload scanned course " +
        "books; an OCR + multilingual-embedding pipeline makes them " +
        "searchable, and the tutor answers only from that class's " +
        "material, so students get citable answers instead of generic " +
        "LLM guesses. Teachers also set custom instructions controlling " +
        "the AI's tone, pedagogical approach, and how it guides students " +
        "toward answers without revealing them outright — control most " +
        "off-the-shelf AI tutors don't expose. Evolved from Math-Mate, a " +
        "step-by-step math tutor (solo project, 2025-2026), into a " +
        "production GCP deployment with CI/CD.",
      note: "Math-Mate is open source; Legal Tutor is a private repo",
      link: "https://github.com/yunus-tuncbilek/math-mate",
      skills: [
        "Python",
        "RAG",
        "LLM Application Architecture",
        "OCR",
        "Embeddings",
        "Google Cloud Platform",
      ],
    },
    {
      name:
        "MicroFaaS — a Function-as-a-Service platform (Lambda-style) " +
        "from scratch",
      description:
        "From-scratch Function-as-a-Service platform modeled on AWS Lambda: users deploy code as functions that run on demand in isolated containers. A custom scheduler routes invocations and keeps a warm pool of reusable containers, trading idle resources for lower cold-start latency.",
      link: "https://github.com/yunus-tuncbilek/aws-lambda-clone",
      skills: [
        "Serverless",
        "Containers",
        "Scheduling",
        "Distributed Systems"
      ],
    },
    {
      name: "Glasshopper",
      description:
        "Co-founded and led engineering for an online knowledge market " +
        "for university extracurriculars — the first public platform " +
        "letting Yale students give structured feedback on " +
        "extracurriculars, alongside one of the first comprehensive " +
        "directories of all campus organizations. Architected and " +
        "deployed a full-stack web app on Google Cloud Platform " +
        "end-to-end, with a jQuery-based interactive front-end and a " +
        "Node.js/MySQL backend.",
      link: "",
      skills: ["Node.js", "MySQL", "jQuery", "Google Cloud Platform"],
    },
    {
      name: "CLM ROS Wrapper",
      description:
        "Open-source ROS wrapper in C++ integrating a legacy computer-vision face-tracker into pre-release social robotics hardware (Jibo), translating raw spatial coordinates into real-time face orientation and attention metrics.",
      link: "https://github.com/sociallyassistiverobotics/clm_ros_wrapper",
      skills: ["C++", "ROS", "OpenCV"],
    },
  ],
  experience: [
    {
      company: "Zhuge Academy Education",
      title: "Head of Computer Science, Programming Instructor",
      dateRange: "Sep 2024 - Jun 2026",
      bullets: [
        "Promoted to Head of Computer Science for driving instructional " +
          "excellence in CS; established code review standards, led " +
          "architecture discussions, and delivered 6 weekly technical " +
          "knowledge-sharing sessions that measurably raised overall " +
          "code quality",
        "Architected technical modules covering advanced Data Structures " +
          "and Algorithms, along with 200+ LeetCode Medium/Hard problems, " +
          "for competitions like the Canadian Computing Competition (CCC) " +
          "Senior Level, driving nearly all students to advance a full " +
          "CCC level (Beginner to Junior or Junior to Senior)",
        "Taught 10+ concurrent technical courses as sole instructor, " +
          "achieving a 100% retention rate in Fall 2025",
      ],
    },
    {
      company: "Department of Mathematics, University of Wisconsin-Madison",
      title: "Graduate Teaching Assistant",
      dateRange: "Aug 2019 - May 2023",
      bullets: [
        "Earned the Exceptional Teaching Award after serving as the sole " +
          "instructor for two math courses",
        "Facilitated technical discussion sections for CS 435 " +
          "(Introduction to Modern Cryptography), focused on the " +
          "transition from theoretical primitives to provably secure " +
          "architectures",
      ],
    },
    {
      company: "Department of Economics, Yale University",
      title: "Research Consultant (Software & Systems Engineering)",
      dateRange: "May 2016 - Jul 2019",
      bullets: [
        "Recognized that a long-standing US Census data-imputation " +
          "problem (60% of cells suppressed for confidentiality) could be " +
          "formulated as a linear program",
        "Architected a high-performance linear programming solver in Python, migrating a legacy optimization framework to a 100% complete solution across all historical data",
        "Engineered a ~150x runtime optimization (2 days to 20 minutes " +
          "per year) by rewriting the legacy solver to leverage Gurobi on " +
          "Yale's HPC clusters",
        "Co-created a public dataset spanning 42 years — 150M recovered " +
          "cell-values — now a standard dataset in spatial and labor " +
          "economics",
        "Designed and published a generalized combinatorial optimization package used for large-scale geographic simulations in spatial economics",
        "Authored core algorithmic systems for peer-reviewed research " +
          "generating 250+ citations to date (NBER Working Paper w26632)",
      ],
    },
    {
      company: "Carnegie Mellon University",
      title:
        "Research Assistant, Summer Undergraduate Applied Mathematics " +
        "Institute",
      dateRange: "May 2017 - Jul 2017",
      bullets: [
        "Selected for a summer research institute focused on extremal " +
          "graph theory and discrete mathematics",
        "Co-authored peer-reviewed research \"Anti-Ramsey Multiplicities\" " +
          "(arXiv:1801.00474), solving open problems on edge-coloring " +
          "properties of complete graphs",
      ],
    },
    {
      company: "Department of Computer Science, Yale University",
      title: "Research Assistant (Software Engineering)",
      dateRange: "May 2016 - Aug 2016",
      bullets: [
        "Engineered a high-performance, open-source ROS wrapper in C++ integrating a legacy computer-vision face-tracker into pre-release social robotics hardware (Jibo)",
        "Optimized multi-modal data pipelines using linear algebra to translate raw spatial coordinates into real-time face orientation and attention metrics",
        "Architected low-latency software components for interactive " +
          "games supporting cognitive development milestones for children " +
          "with ADHD, culminating in a successful production launch",
        "Maintained clean code standards and version control, publishing " +
          "the core integration framework as an open-source contribution",
      ],
    },
  ],
  education: [
    {
      school: "University of Wisconsin-Madison",
      degree: "Masters in Mathematics",
      dateRange: "Sep 2019 - Jul 2023",
      achievements: [
        "Master of Arts in Mathematics, GPA 3.625 (Dec 2022)",
        "Graduate Studies in Mathematics (PhD Program – Incomplete), " +
          "Analytic Number Theory, GPA 3.750",
        "Passed all doctoral qualifying examinations required for PhD Candidacy",
        "Completed 64 credits (22 courses) of advanced graduate coursework",
        "Earned the Exceptional Teaching Award as Graduate Teaching Assistant",
      ],
    },
    {
      school: "Yale University",
      degree: "B.S. in Computer Science and Mathematics",
      dateRange: "Sep 2014 - May 2018",
      achievements: [
        "GPA 3.83",
        "Distinction in the Major (A or A- in three-quarters of major " +
          "credits)",
        "Cum Laude (Top 30 percent of the graduating class in GPA)",
        "Top 500, Putnam Mathematics Competition (2017)",
      ],
    },
  ],
};
