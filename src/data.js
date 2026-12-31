export const resumeData = {
  name: "Harsh Kanojia",
  role: "AI & Cybersecurity Researcher",
  contact: {
    linkedin: "harsh-kanojia369",
    github: "harsh-hak",
    email: "harshk.cyber@gmail.com",
    phone: "+91 8700158124",
    cv: "https://drive.google.com/file/d/1542Wd5v1A8eR68wXLL1UuNP7fXiFRkyK/view?usp=sharing",
    topmate: "harsh_cyber",
    substack: "harshkanojia"
  },
  summary: "Results-driven Cyber Security Researcher and AI Security Enthusiast with hands-on experience in penetration testing, security automation, and AI-driven cybersecurity solutions. Experienced in developing and evaluating Large Language Models (LLMs) and Small Language Models (SLMs) for cybersecurity applications, including benchmarks, security evaluation, and evaluations of agentic systems, intelligent security automation, and AI-assisted threat analysis. Skilled in vulnerability assessment, SOC operations, secure system design, and Python development, with a strong passion for offensive security, cybersecurity research, and building practical AI-powered defense solutions.",
  experience: [
    {
      role: "Research Assistant – AI in Education & AI Safety",
      company: "Deakin University, GIFT City Campus",
      location: "India",
      duration: "October 2026 - December 2026",
      mentor: "Professor Hridoy Sankar Dutta",
      mentorLink: "https://hridaydutta123.github.io/",
      description: [
        "Working as a Research Assistant at [Deakin University](https://experts.deakin.edu.au/74506-harsh-kanojia) under the mentorship of [Professor Hridoy Sankar Dutta](https://hridaydutta123.github.io/).",
        "Conducting research on Small Language Model (SLM) security and AI security, analyzing vulnerabilities and developing defense mechanisms."
      ]
    },
    {
      role: "Industry Project - SOC Monitoring & Incident Response Platform (Local LLM / AI Integration)",
      company: "Decimal Point Analytics Pvt. Ltd.",
      location: "India",
      duration: "Apr 14, 2026 - Jun 14, 2026",
      description: [
        "Built a SOC monitoring & incident-response platform with Decimal Point Analytics - centralizing multi-source alerts/logs for analysis, investigation and response.",
        "Integrated local LLMs for alert enrichment, investigation summaries and false-positive reduction, with log normalization, detection engineering and triage workflows."
      ]
    },
    {
      role: "Junior Cybersecurity Lead",
      company: "Gopher Industries",
      location: "Australia (Remote)",
      duration: "Nov 2025 - Feb 2026",
      description: [
        "Led vulnerability identification in infrastructure and applications using Nmap, Nessus, and Burp Suite, reducing exploitable weaknesses by 25%.",
        "Managed end-to-end incident response by validating SIEM alerts and mapping adversary behavior to MITRE ATT&CK framework."
      ]
    },
    {
      role: "Cybersecurity Analyst",
      company: "BCA Labs",
      location: "Delhi, India",
      duration: "Jan 2025 - Jul 2025",
      description: [
        "Performed web application penetration testing using Burp Suite and OWASP methodologies.",
        "Identified high-risk vulnerabilities (SQLi, XSS, IDOR), reducing attack surface by 40%.",
        "Discovered and verified multiple web security bugs across production environments."
      ]
    },

  ],
  projects: [
    {
      title: "Sentry-AI",
      tech: "Wazuh SIEM, Ollama (Llama 3/Qwen), ChromaDB (RAG), Python",
      points: [
        "Offline Wazuh SIEM copilot using local LLMs (Ollama) to ingest, normalize and analyze telemetry, eliminating alert fatigue.",
        "MITRE ATT&CK mapping, dynamic risk scoring, temporal alert correlation, RAG threat-intel chat (ChromaDB) and PDF/DOCX reporting."
      ],
      features: [
        "Log Normalization Pipeline: Ingests and standardizes raw security events (Windows Event Logs, Linux Syslogs, Suricata, Sysmon, etc.) into a unified schema in real-time.",
        "Local Explainable AI Analysis: Evaluates logs using local Ollama models (e.g. Llama 3, Qwen) for threat analysis, providing human-readable explanations. Includes an automatic offline fallback simulator.",
        "MITRE ATT&CK Mapping: Translates ingested Wazuh events into specific MITRE Tactics & Techniques.",
        "Temporal Incident Correlation: Automatically groups related, discrete alerts (e.g. brute-force authentication followed by privilege escalation) occurring within specific timeframes into unified incidents.",
        "Dynamic Risk Scoring Engine: Computes risk scores from 0-100 by factoring in Wazuh rule severity, host asset weights, and historical attack frequencies.",
        "RAG-Powered Security Copilot Chat: An interactive conversational assistant utilizing Retrieval-Augmented Generation (RAG) over locally persisted threat intelligence databases (ChromaDB).",
        "Gateway Settings Cockpit: A real-time configuration manager to adjust, validate, and save API connections to Wazuh Managers, local Ollama hosts/models, and daemon simulators.",
        "Executive Reporting: Downloadable compliance and incident report summaries generated dynamically in PDF and DOCX formats."
      ],
      link: "https://github.com/harsh-hak/DPA-SOC-AI-Platform",
      demoLink: "https://harsh-hak.github.io/Sentry-AI/landing-page/"
    },
    {
      title: "ShadowScan",
      tech: "Asyncio, Python, OSI L4-L7, Recon Ops",
      points: [
        "Asyncio-based, high-concurrency reconnaissance engine for deep infrastructure auditing across OSI L4-L7.",
        "Automates multi-vector service discovery and flags vulnerable services and configuration flaws in complex topologies."
      ],
      features: [
        "Asynchronous Architecture: High-concurrency network scanning utilizing Python's Asyncio library.",
        "Service Discovery: Automates service detection and protocol identification across OSI L4-L7 layers.",
        "Risk Flagging: Automatically highlights vulnerable services and configuration flaws during discovery."
      ],
      link: "https://github.com/harsh-hak/ShadowScan",
      demoLink: "https://harsh-hak.github.io/ShadowScan/"
    },
    {
      title: "Malware Analyzer X",
      tech: "Python, YARA, Heuristic Analysis, ELF Forensics",
      points: [
        "Static Linux ELF forensics combining YARA signature matching, entropy/header heuristics and VirusTotal intelligence.",
        "Generates comprehensive behavioral threat scoring and reports for ELF binaries."
      ],
      features: [
        "Signature Matching: Direct integration with custom and community YARA rules for precise signature detection.",
        "Heuristic Scoring: Computes threat scores using entropy checks and header forensics for ELF binaries.",
        "Intel Integration: Combines local scan results with VirusTotal reputation APIs for enhanced validation."
      ],
      link: "https://github.com/harsh-hak/Malware-Analyzer-X",
      demoLink: "https://harsh-hak.github.io/Malware-Analyzer-X/"
    }
  ],
  education: [
    {
      institution: "Deakin University",
      location: "Gujarat, India",
      degree: "Master of Cyber Security - Professional (WAM: 80%)",
      duration: "Jul 2025 - Present",
      points: [
        "Led a research & technology club during the program, alongside guided research in AI & SLM security as a Research Assistant at the GIFT Campus.",
        "High Distinction (HD) achiever throughout the course, maintaining an overall WAM of 80% across the program subjects."
      ]
    },
    {
      institution: "JIMS Engineering Management Technical Campus",
      location: "Greater Noida, India",
      degree: "Bachelor of Computer Applications - Cyber Security (CGPA: 8.2/10)",
      duration: "Jul 2022 - Jun 2025",
      points: [
        "Subject topper in BCA (Cyber Security) with CGPA 8.2/10, JIMS Engineering Management Technical Campus, Greater Noida.",
        "Poster Presenter at INDIACom 2025 ([A Python-Based Network Vulnerability Scanner Tool for Enhanced Cybersecurity](https://ieeexplore.ieee.org/abstract/document/11115758)) & AIMT poster, Greater Noida (2024)."
      ]
    }
  ],
  skills: [
    "Malware Analysis", "Digital Forensics", "Threat Hunting", "Vulnerability Assessment",
    "Penetration Testing", "Incident Response", "SIEM/Log Analysis",
    "Python", "Bash", "Linux Administration",
    "Wireshark", "Nmap", "Nessus", "Burp Suite", "Metasploit",
    "Git", "YARA", "VirusTotal API", "AWS IAM",
    "Docker", "Privilege Escalation", "Red Teaming"
  ],
  certifications: [
    {
      title: "Certified Penetration Testing Professional (C|PENT) v200",
      issuer: "EC-Council",
      date: "September 2026"
    },
    {
      title: "CompTIA Security+ (SY0-701)",
      issuer: "CompTIA",
      date: "June 2026",
      score: "834/900",
      candidateId: "COMP001023077268",
      code: "8113fb46c5f447cf94308689eeac98a7",
      verifyLink: "http://verify.CompTIA.org"
    },
    {
      title: "AWS Certified Solutions Architect - Associate",
      issuer: "Amazon Web Services (AWS)",
      date: "August 2026",
      code: "27abd2b51230474990a62fd13c7fa800",
      verifyLink: "https://aws.amazon.com/verification"
    },
    {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      date: "2026",
      verifyLink: "https://catalog-education.oracle.com/"
    }
  ],
  researchAndPublications: [
    {
      type: "PAPER",
      title: "A Python-Based Network Vulnerability Scanner Tool for Enhanced Cybersecurity",
      publisher: "IEEE",
      conference: "International Conference on Computing for Sustainable Global Development (INDIACom)",
      link: "https://ieeexplore.ieee.org/abstract/document/11115758",
      year: "2025"
    },
    {
      type: "POSTER_PRESENTATION",
      title: "Packet by packet: navigating cybersecurity with wireshark (POSTER)",
      publisher: "AIMT",
      conference: "7th International Conference on Emerging Trends in Business Management and Cyber Security: The New Revolution of Industry 5.0",
      location: "Army Institute of Management & Technology, Greater Noida",
      year: "2024",
      date: "March 15-16, 2024"
    }
  ]
};
