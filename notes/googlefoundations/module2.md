
## Early Malware & Historical Attacks

Modern cyberattacks are rarely built completely from scratch—threat actors routinely adapt and enhance earlier methods. Studying foundational attacks provides context for modern detection and incident response.

### Core Definitions

* **Computer Virus:** Malicious code written to interfere with computer operations and damage data or software. It attaches itself to programs or documents and spreads across computers in a network.
* **Malware:** Software designed to harm devices or networks (the modern umbrella term encompassing viruses, worms, and other malicious code).
* **CERTs (Computer Emergency Response Teams):** Specialized teams established to respond to computer security incidents; their responsibilities have since expanded across broader security operations.

### Landmark Early Attacks

| Attack | Year & Creator | Original Intent | Mechanism & Flaw | Impact & Industry Legacy |
| :--- | :--- | :--- | :--- | :--- |
| **Brain Virus** | **1986** — Alvi brothers | Track illegal copies of medical software and prevent license piracy (not meant to destroy data or hardware). | Infected machines running pirated software, then copied itself onto every inserted disk, spreading globally within months. | Slowed productivity and disrupted business operations. Proved the need for formal plans to maintain both security and business continuity. |
| **Morris Worm** | **1988** — Robert Morris | Assess the size of the internet by crawling the web and tallying connected computers. | Failed to track already-infected machines, repeatedly re-installing itself until hosts ran out of memory and crashed. | Hit ~6,000 computers (~10% of the internet at the time) and caused millions in damages. Directly led to the creation of **CERTs**. |

> **Exam Trap:** Neither the Brain virus nor the Morris worm was originally intended to be destructive—both were early examples of unintended impact at scale. Remember the direct cause-and-effect link: **Morris Worm (1988) → Creation of CERTs**.

## Attacks in the Digital Age

The expansion of reliable high-speed internet eliminated the need for physical disks to spread malware, enabling attacks to scale globally in hours and shifting threat actors toward exploiting human behavior and unpatched systems.

### Core Definitions

* **Social Engineering:** A manipulation technique that exploits human error to gain private information, access, or valuables.
* **Phishing:** The use of digital communications to trick people into revealing sensitive data or deploying malicious software.

### Landmark Digital-Age Attacks

| Attack | Year & Target / Creator | Mechanism & Root Cause | Scale & Financial Impact | Industry Legacy |
| :--- | :--- | :--- | :--- | :--- |
| **LoveLetter Attack** | **2000** — Created by Onel De Guzman | Email with subject `"I Love You"` and attachment `"Love Letter For You"`. Opening it scanned the victim's address book, auto-emailed all contacts (appearing to come from a friend), and installed a credential/password stealer. | Infected **45 million** computers globally; caused over **$10 billion** in damages. | First major example of **social engineering**, proving to threat actors how effectively human trust can be exploited. |
| **Equifax Breach** | **2017** — Equifax (credit reporting agency) | Resulted from multiple security failures—specifically failing to patch **multiple known vulnerabilities** in the months preceding the breach. | **143+ million** customer records stolen (~40% of all Americans), exposing SSNs, birth dates, driver's license numbers, addresses, and credit card numbers. Settled with the U.S. government for **$575+ million**. | Highlighted the massive financial cost of data breaches and pushed organizations to prioritize preventative controls and vulnerability management. |

> **Exam Trap:** Keep the root causes distinct—**LoveLetter** exploited *human error* (social engineering via email), while **Equifax** was not caused by a single unknown flaw, but by the company's failure to remediate *multiple known vulnerabilities*.

### Modern Risk Factors & Analyst Defense

* **Convenience vs. Privacy Trade-Off:** Social media platforms exposing public user data fuel a steady rise in social engineering attacks when users prioritize convenience over privacy.
* **Proactive Defense:** Security analysts mitigate human-layer risk by managing inappropriate technology use and leading regular **internal security trainings** (particularly on spotting phishing emails).


## Common Attack Methods

> **Terminology Note:** Response teams established after the Morris worm (CERTs) are now commonly referred to as **CSIRTs (Computer Security Incident Response Teams)**. The LoveLetter attack is also widely known as the **ILOVEYOU virus**.

### Phishing Variants

| Attack Type | Mechanism & Target |
| :--- | :--- |
| **Business Email Compromise (BEC)** | Threat actor sends an email appearing to be from a known source, making a seemingly legitimate request for information to gain a **financial advantage**. |
| **Spear Phishing** | Malicious email targeting a **specific user or group**, disguised to look like it originates from a trusted source. |
| **Whaling** | A specialized form of spear phishing targeting **company executives** to gain access to high-value sensitive data. |
| **Vishing** | Exploiting **electronic voice communications** (phone/VoIP) to obtain sensitive information or impersonate a known source. |
| **Smishing** | Using **text messages (SMS)** to trick users into revealing sensitive information or to impersonate a known source. |

### Malware Types

The primary objective of malware is typically **financial gain** or acquiring an **intelligence advantage** against a person, organization, or territory.

| Malware Type | Mechanism & Impact |
| :--- | :--- |
| **Viruses** | Malicious code requiring **user initiation** (opening a malicious attachment or download). Hides in other files on the infected system and inserts its own code when those files are opened to damage or destroy data. |
| **Worms** | **Self-replicating** malware that duplicates and spreads across devices on the same network on its own—**no user download or action required**. |
| **Ransomware** | Encrypts an organization's data and demands payment (ransom) to restore access. |
| **Spyware** | Secretly accesses devices to gather and sell personal data without consent (e.g., private emails, texts, voice/image recordings, and location data). |

> **Exam Trap (Virus vs. Worm):** A **virus** requires human action (opening a file/attachment) to execute and spread, whereas a **worm** self-replicates and spreads automatically across a network without user intervention.

### Social Engineering Attacks

Social engineers build an environment of false trust and lies to exploit human error.

| Attack Type | Method |
| :--- | :--- |
| **Social Media Phishing** | Threat actor harvests detailed target info from social media platforms before launching a tailored attack. |
| **Watering Hole Attack** | Threat actor compromises a website frequently visited by a specific group of target users. |
| **USB Baiting** | Threat actor leaves a malware-infected USB drive where an employee will find and plug it in, unknowingly infecting the network. |
| **Physical Social Engineering** | Threat actor impersonates an employee, customer, or vendor to gain unauthorized **physical access** to a facility. |

### Psychological Principles of Social Engineering

| Principle | How Threat Actors Exploit It |
| :--- | :--- |
| **Authority** | Impersonating individuals in power, exploiting human conditioning to respect and obey authority figures. |
| **Intimidation** | Using bullying tactics to pressure or frighten victims into complying. |
| **Consensus / Social Proof** | Leveraging peer behavior to appear legitimate (e.g., claiming other employees have already granted them access to the same private data). |
| **Scarcity** | Implying that goods, services, or opportunities are in limited supply. |
| **Familiarity** | Establishing a fake emotional connection with a user to lower their guard. |
| **Trust** | Cultivating an emotional relationship **over time** to build deep trust and extract personal information. |
| **Urgency** | Pressuring targets to act immediately without pausing to verify or question the request. |

> **Exam Trap (Familiarity vs. Trust):** Both involve emotional manipulation, but **Familiarity** is a quick, fake emotional connection, whereas **Trust** is a relationship deliberately built and exploited *over time*.


## Incident Response Priorities (Case Study)

### Real-World Example: Unwiped Third-Party Server

* **Incident:** An engineer at another financial institution bought a decommissioned server off eBay and powered it on to find **20 million credit card records** still intact.
* **Root Cause:** Outsourcing data centers without enforcing or auditing **third-party data sanitization** (how vendors securely wipe retired hardware).
* **Lesson:** Security responsibility does not end when infrastructure is outsourced; organizations must govern third-party asset disposal.

### Core Breach-Handling Principles

1. **Stay Calm Under Pressure:** Incident responders set the tone—panicking slows down containment and decision-making.
2. **Contain First, Investigate Second:** Priority #1 is stopping active data loss (shutting down affected servers, data centers, or communications) before moving into root-cause investigation.
3. **Follow the Incident Management Plan:** Execute established incident response procedures step by step rather than improvising.

> **Key Takeaway:** In an active breach, **containment always precedes investigation**—stop the bleeding first, then figure out how it happened.


## The Eight CISSP Security Domains

**CISSP (Certified Information Systems Security Professional)** organizes cybersecurity work into **eight interrelated domains**. Because these domains overlap, a gap in any single domain can expose the entire organization.

### Domains 1–4

| # | Domain | Core Focus | Practical Analyst Example |
| :--- | :--- | :--- | :--- |
| **1** | **Security and Risk Management** | Defining security goals and objectives, risk mitigation, compliance, business continuity, and legal requirements. | Updating company policies on private health information following changes to federal regulations like **HIPAA**. |
| **2** | **Asset Security** | Securing digital and physical assets; managing data **storage, maintenance, retention, and destruction**. | Ensuring retired hardware and any confidential data on it are properly wiped, disposed of, and destroyed. |
| **3** | **Security Architecture and Engineering** | Optimizing data security by ensuring effective **tools, systems, and processes** are in place. | Properly configuring a **firewall** to prevent attacks that could disrupt productivity. |
| **4** | **Communication and Network Security** | Managing and securing **physical networks** and **wireless communications**. | Analyzing user behavior, spotting connections to unsecured wireless hotspots, and enforcing a network policy to mitigate exposure. |

### Key Terms Introduced

* **HIPAA (Health Insurance Portability and Accountability Act):** A U.S. federal compliance regulation governing the protection of private health information.
* **Firewall:** A security device used to monitor and filter incoming and outgoing computer network traffic.

> **Exam Trap (Domain 3 vs. Domain 4):** Configuring a firewall falls under **Security Architecture and Engineering** (setting up effective security tools/systems), whereas securing physical/wireless connections and creating policies against unsecured Wi-Fi hotspots falls under **Communication and Network Security**.


### Domains 5–8

| # | Domain | Core Focus | Practical Analyst Example |
| :--- | :--- | :--- | :--- |
| **5** | **Identity and Access Management (IAM)** | Enforcing policies to control and manage **physical assets** (office spaces) and **logical assets** (networks, applications); validating identities and documenting access roles. | Setting up employee keycard access to company buildings. |
| **6** | **Security Assessment and Testing** | Conducting security control testing, collecting and analyzing data, and running **security audits** to monitor for risks, threats, and vulnerabilities. | Regularly auditing user permissions to ensure only authorized staff can view payroll/salary data. |
| **7** | **Security Operations** | Conducting investigations and implementing preventative measures during day-to-day monitoring and response. | Responding to an alert about an unknown device on the internal network by following established procedures to contain the threat. |
| **8** | **Software Development Security** | Applying **secure coding practices** and integrating security throughout the **Software Development Life Cycle (SDLC)**. | Advising a dev team building a new mobile app on password policies and secure user data handling. |

### Key Terms Introduced

* **Physical vs. Logical Assets:** Physical assets are tangible spaces or hardware (e.g., office buildings), while logical assets are digital resources (e.g., networks, applications, data).
* **Secure Coding Practices:** A set of recommended guidelines used to build secure applications and services.
* **Software Development Life Cycle (SDLC):** The structured process of planning, creating, testing, and deploying software—where security must be embedded from the start.

> **Exam Trap (Domain 5 vs. Domain 6):** Provisioning and managing access (e.g., keycards, login roles) belongs to **IAM (Domain 5)**—and includes *both* physical and logical access. Periodically *auditing* those permissions to catch unauthorized access (e.g., checking who can see payroll) belongs to **Security Assessment and Testing (Domain 6)**.


## Attack Types Mapped to CISSP Domains

Data breaches range from simple to complex and often span one or more CISSP security domains.

| Attack Type | Definition | Common Examples / Forms | Associated CISSP Domain(s) |
| :--- | :--- | :--- | :--- |
| **Password Attack** | An attempt to gain unauthorized access to password-secured devices, systems, networks, or data. | Brute force, Rainbow table | Communication and Network Security |
| **Social Engineering Attack** | Manipulation exploiting human error to gain private information, access, or valuables. | Phishing, Smishing, Vishing, Spear phishing, Whaling, Social media phishing, BEC, Watering hole, USB baiting, Physical social engineering | Security and Risk Management |
| **Physical Attack** | A security incident affecting both **physical and digital environments** where it is deployed. | Malicious USB cable, Malicious flash drive, Card cloning and skimming | Asset Security |
| **Adversarial Artificial Intelligence** | Manipulating AI and machine learning (ML) technology to conduct attacks more efficiently. | AI/ML manipulation | Communication and Network Security; Identity and Access Management (IAM) |
| **Supply-Chain Attack** | Targeting systems, applications, hardware, or software to find a vulnerability for deploying malware at any point in a third-party supply chain. | Compromised third-party hardware, software, or vendor updates | Security and Risk Management; Security Architecture and Engineering; Security Operations *(and others)* |
| **Cryptographic Attack** | Attacks targeting secure forms of communication between a sender and an intended recipient. | Birthday, Collision, Downgrade | Communication and Network Security |

### Why Supply-Chain Attacks Are High-Impact

* **Third-Party Exposure:** Because virtually every product passes through multiple third parties, a compromise can be introduced at any stage before reaching the customer.
* **Cascading Cost:** A single compromised vendor or component can simultaneously impact multiple downstream organizations and their employees.

> **Exam Trap (Domain Mappings):** Watch for multi-domain and non-obvious mappings—**Social Engineering** maps to *Security and Risk Management*, **Physical Attacks** map to *Asset Security*, and **Adversarial AI** spans both *Communication and Network Security* and *IAM*.


## Threat Actors & Hacker Types

### Threat Actor Categories

| Threat Actor | Profile & Behavior | Primary Motivations & Goals |
| :--- | :--- | :--- |
| **Advanced Persistent Threats (APTs)** | Highly skilled attackers who research targets (large corporations, government entities) in advance, gain unauthorized network access, and remain **undetected for extended periods**. | Damaging critical infrastructure (power grids, natural resources); stealing intellectual property (trade secrets, patents). |
| **Insider Threats** | Individuals who abuse their **authorized access** to obtain data that can harm the organization. | Sabotage, corruption, espionage, unauthorized data access or leaks. |
| **Hacktivists** | Threat actors driven by a **political agenda** who abuse digital technology to advance their cause. | Demonstrations, propaganda, social change campaigns, fame. |

### Hacker Categories

A **hacker** is any person (from beginner to advanced) who uses computers to gain access to computer systems, networks, or data.

| Category | Also Known As | Behavior & Motivation |
| :--- | :--- | :--- |
| **Authorized Hackers** | Ethical Hackers | Follow a code of ethics and adhere to the law; conduct organizational risk evaluations to safeguard people and organizations from malicious actors. |
| **Semi-Authorized Hackers** | Security Researchers | Search for vulnerabilities but **do not exploit or take advantage** of the flaws they find. |
| **Unauthorized Hackers** | Unethical Hackers | Malicious threat actors who disregard the law; primarily aim to collect and sell confidential data for financial gain. |

### Additional Hacker Archetypes

These profiles can overlap with one or more of the three main categories above:

* **New & Unskilled Threat Actors:** Rely on existing malware, pre-built scripts, and known tactics to learn/build hacking skills, seek revenge, or exploit low-hanging weaknesses.
* **Contracted Hackers (For-Hire):** Driven strictly by completing paid jobs rather than a personal agenda; may operate ethically or unethically across legal or illegal contracts.
* **Vigilante Hackers:** Operate outside standard boundaries with the goal of protecting the world from unethical hackers.

> **Exam Distinction (Threat Actor vs. Hacker):** **Threat actors** are defined by their *malicious intent*, whereas **hackers** are defined by their *technical skills and motivations* (which can be ethical, research-oriented, or malicious).

### Reference Resources

* **Hacking Google (Video Series):** Documentary series showcasing how security teams defend organizations and users against real-world threat actors.


## Module 2 Glossary

| Term | Definition |
| :--- | :--- |
| **Adversarial Artificial Intelligence (AI)** | A technique that manipulates AI and machine learning (ML) technology to conduct attacks more efficiently. |
| **Business Email Compromise (BEC)** | A phishing attack where a threat actor impersonates a known source to obtain a financial advantage. |
| **CISSP** | Certified Information Systems Security Professional—a globally recognized information security certification awarded by the International Information Systems Security Certification Consortium. |
| **Computer Virus (Virus)** | Malicious code written to interfere with computer operations and cause damage to data and software. |
| **Cryptographic Attack** | An attack that affects secure forms of communication between a sender and an intended recipient. |
| **Hacker** | Any person who uses computers to gain access to computer systems, networks, or data. |
| **Malware** | Software designed to harm devices or networks. |
| **Password Attack** | An attempt to access password-secured devices, systems, networks, or data. |
| **Phishing** | The use of digital communications to trick people into revealing sensitive data or deploying malicious software. |
| **Physical Attack** | A security incident that affects both digital and physical environments where the incident is deployed. |
| **Physical Social Engineering** | An attack where a threat actor impersonates an employee, customer, or vendor to obtain unauthorized access to a physical location. |
| **Social Engineering** | A manipulation technique that exploits human error to gain private information, access, or valuables. |
| **Social Media Phishing** | An attack where a threat actor collects detailed information about a target on social media sites before initiating the attack. |
| **Spear Phishing** | A malicious email attack targeting a specific user or group of users, appearing to originate from a trusted source. |
| **Supply-Chain Attack** | An attack targeting systems, applications, hardware, and/or software to locate a vulnerability where malware can be deployed. |
| **USB Baiting** | An attack where a threat actor strategically leaves a malware-infected USB stick for an employee to find and plug in, unknowingly infecting a network. |
| **Vishing** | The exploitation of electronic voice communication to obtain sensitive information or impersonate a known source. |
| **Watering Hole Attack** | An attack where a threat actor compromises a website frequently visited by a specific group of users. |

> **Exam Trap (Physical Attack vs. Physical Social Engineering):** A **physical attack** uses physical hardware/media to compromise digital and physical environments (e.g., malicious USB cables, card skimmers), whereas **physical social engineering** relies on human impersonation (posing as a vendor, employee, or customer) to gain unauthorized entry to a physical space.





