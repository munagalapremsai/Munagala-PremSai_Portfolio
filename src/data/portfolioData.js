export const personalInfo = {
  name: 'Prem Sai Munagala',
  shortName: 'Prem Sai',
  title: 'Cyber Security Analyst · Ethical Hacker · VAPT',
  tagline:
    'Offensive security specializing in VAPT, ethical hacking, and Python scripting and automation across web apps, APIs, and networks using Kali Linux, Burp Suite, and Nmap.',
  email: 'munagalapremsai@gmail.com',
  phone: '+91 74168 88675',
  linkedin: 'https://www.linkedin.com/in/prem-sai-munagala/',
  github: 'https://github.com/munagalapremsai',
  location: 'Vadodara, Gujarat, India',
  resumeUrl: '/Prem_Sai_Munagala_Resume.pdf',
  status: '4th Year B.E. Student · Open to Opportunities',
}

export const aboutText = `Driven Cyber Security Analyst, Ethical Hacker, and Vulnerability Assessment and Penetration Testing (VAPT) Practitioner combining offensive testing with Python Scripting and Automation to secure web apps, APIs, and networks. Executes full lifecycle VAPT using Kali Linux, Burp Suite, Nmap, and Metasploit to validate OWASP Top 10 flaws with CVSS v3.1 scoring. Engineers Python Scripting and Automation (Requests, Scapy, Subprocess, Asyncio) for reconnaissance, scanning, log analysis, and threat detection. reports actively exploits real-world defensive controls.`

export const education = [
  {
    degree: 'B.E. — Computer Science & Engineering (Cyber Security)',
    institution: 'Parul Institute of Engineering and Technology',
    location: 'Vadodara, Gujarat',
    period: 'July 2023 – June 2027',
    highlight: 'Currently in 4th Year',
    description:
      'Focused engineering curriculum covering advanced cybersecurity methodologies, cryptography, network security, web application security, and secure software development.',
  },
]

export const experience = [
  {
    role: 'Ethical Hacking & VAPT Intern',
    company: 'Parul Institute of Engineering & Technology',
    location: 'Vadodara, Gujarat',
    period: 'Aug 2026 – Dec 2026',
    points: [
      'Cyber Security Hardened web apps, APIs, networks, and identity workflows via manual VAPT, OWASP Top 10 exploit verification, and Python-automated threat-intel enrichment, ranking exposures with CVSS, EPSS, and CISA KEV to drive fast remediation, OS hardening, and verified patch closure.',
      'Offensive VAPT & Ethical Hacking Executed end-to-end web, API, and network penetration testing across OWASP Top 10 and API Top 10 surfaces using Kali Linux, Burp Suite, Nmap, and Metasploit, validating exploitability via reproducible PoC chains and prioritizing fixes with CVSS, EPSS',
      'Python Scripting & Security Automation Built Modular Python and Bash tooling (Requests, Scapy, Subprocess, Asyncio) to automate reconnaissance, threat-intel enrichment, log analysis, and real-time alerting, eliminating manual triage bottlenecks and accelerating mean time to detect.',
    ],
  },
]

export const projects = [
  {
    title: 'Email Security Gateway with Threat Intelligence & Digital Forensics',
    subtitle: 'Enterprise-Grade Email Threat Detection System',
    tags: ['Python', 'JavaScript', 'VirusTotal', 'SQLite', 'FastAPI', 'OpenCV'],
    description:
      'Engineered an autonomous email security gateway that detects phishing, BEC, optical quishing, and malware by combining real-time threat intelligence with digital forensics.',
    highlights: [
      'Parsed MIME/RFC-5322 emails and payloads through a sub-200ms local Quick Scan and a full Deep Scan pipeline.',
      'Verified SPF, DKIM, and DMARC, decoded QR codes with OpenCV, and detected IDN homoglyph domains and phishing intent.',
      'Extracted and enriched IOCs through VirusTotal v3, AbuseIPDB, and a local SQLite cache.',
      'Built a confidence-weighted 0-100 risk scorer, actionable verdicts, encrypted forensic logs, and a SOC dashboard.',
      'Secured evidence with AES-128 Fernet, added PDF reporting and a Chrome Manifest V3 extension, and validated the system with 128 automated tests.',
    ],
    featured: true,
  },
]

export const skills = {
  languages: [
    'Python',
    'Scripting and Automation',
    'C',
    'HTML / CSS',
    'JavaScript',
    'Bootstrap',
    'Oracle (SQL)',
  ],
  tools: ['VS Code', 'Git', 'GitHub', 'PyCharm'],
  frameworks: ['Kali Linux', 'Nmap', 'Burp Suite', 'OWASP ZAP', 'Fast API'],
  security: [
    'Cyber Security',
    'VAPT',
    'Ethical Hacking',
    'Web & API Pentesting',
    'Network Security',
    'OWASP Top 10',
    'API Top 10',
    'Scripting & Automation',
    'Vulnerability Assessment',
  ],
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
