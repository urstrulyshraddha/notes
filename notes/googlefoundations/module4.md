## Core Cybersecurity Tools

### Logs (The Foundation of Monitoring)

* **Log:** A record of events that occur within an organization's systems.
* **Examples:** Records of employees signing into their computers or accessing web-based services.
* **Purpose:** Provide the raw data that security tools organize and analyze to help professionals identify vulnerabilities and potential security breaches.

### Security Information and Event Management (SIEM) Tools

* **Definition:** An application that collects and analyzes log data in real time to monitor critical activities across an organization.
* **Core Function:** Aggregates data from multiple sources, filters out noise, and triggers alerts for specific risks and threats—saving analysts from manually reviewing pages of raw logs so teams can prevent or quickly react to breaches as they happen.
* **Common Analyst Tasks:**
  * Analyzing filtered events and patterns
  * Performing incident analysis
  * Proactively searching for threats

| SIEM Tool | Deployment Model | Key Characteristics |
| :--- | :--- | :--- |
| **Splunk Enterprise** | **Self-hosted** | Part of the Splunk data analysis platform; used to retain, analyze, and search an organization's log data. |
| **Google Chronicle** | **Cloud-native** | Stores security data for search and analysis; cloud-native design enables fast delivery of new features. |

### Playbooks & Network Protocol Analyzers

| Tool | Also Known As | Definition & Purpose | Examples / Use Cases |
| :--- | :--- | :--- | :--- |
| **Playbook** | Operational manual / runbook | A manual providing step-by-step details for any operational action, guiding analysts **before, during, and after** a security incident (varies by organization). | Incident response procedures, security/compliance reviews, access management workflows. |
| **Network Protocol Analyzer** | **Packet sniffer** | A tool designed to capture and analyze data traffic traveling within a network. | **tcpdump**, **Wireshark** |

> **Exam Traps:**
> - **Splunk Enterprise vs. Chronicle:** Both are SIEM tools, but **Splunk Enterprise** is **self-hosted**, whereas **Chronicle** is **cloud-native**.
> - **SIEM vs. Packet Sniffer:** A **SIEM** collects and analyzes *system/event logs* across an organization, while a **network protocol analyzer (packet sniffer)** like **Wireshark** or **tcpdump** captures and inspects *network data traffic*.


## Forensic Playbooks & Toolkit Nuances

### SIEM Dashboards & Hosting Trade-Offs

* **Dashboards:** SIEM tools provide visual dashboards that organize log data into categories, allowing analysts to select and inspect specific datasets.
* **Cloud vs. On-Premise Hosting:** Organizations generally choose a hosting model based on their security team's size and technical expertise:
  * **Cloud-hosted SIEM:** Typically easier to set up, use, and maintain—often preferred by smaller or less experienced security teams.
  * **On-premise SIEM:** Hosted internally; requires greater hands-on setup and maintenance expertise.

### Forensic Investigation Playbooks

While organizations typically maintain multiple playbooks across operations, two playbooks are critical at the start of a digital forensic investigation (e.g., gathering breach evidence for a cybersecurity insurance claim):

| Playbook | Core Purpose | Key Analyst Responsibilities |
| :--- | :--- | :--- |
| **Chain of Custody Playbook** | Documenting evidence **possession and control** throughout an incident lifecycle. | Record the **who, what, where, and why** of collected evidence; keep evidence secure; log and report **every single time** evidence is moved or transferred so all parties know its exact location at all times. |
| **Protecting and Preserving Evidence Playbook** | Properly handling **fragile and volatile digital evidence** without altering or invalidating it. | Follow the **order of volatility** to capture fragile data first; create forensic copies and conduct all analysis on those copies rather than the original media. |

### Core Digital Forensics Rules

* **Volatile Data:** Digital data that may be lost if a device powers off, regardless of the reason (e.g., data in active memory).
* **Order of Volatility:** A standardized sequence outlining the order in which digital evidence must be preserved from first to last, prioritizing the most volatile data before it disappears.
* **First Priority — Preserve via Copies:** Improperly handling digital evidence can alter or compromise it, rendering it unusable in legal or insurance proceedings. Analysts must **make copies first** and run their investigation exclusively on those copies.

> **Exam Trap (Chain of Custody vs. Order of Volatility):** **Chain of custody** tracks *human handling and physical/digital possession* (who had the evidence, where it went, and when), whereas the **order of volatility** dictates the *technical capture sequence* (collecting fragile, power-dependent data first before shutting down or imaging a system).

### Reference Resources

* **Google Cybersecurity Action Team Threat Horizon Report:** Strategic threat intelligence covering risks to cloud enterprise environments.
* **CISA Free Cybersecurity Services and Tools:** A curated directory of open-source cybersecurity tools maintained by the Cybersecurity & Infrastructure Security Agency.

## Operating Systems & Programming Languages

Organizations use programming to give computers a specific set of instructions to execute tasks—allowing security analysts to automate repetitive processes with high accuracy and efficiency, reduce human error, and save hours or days compared to manual work.

### Core Tools Comparison

| Tool | Category | Definition & Key Characteristics | Common Analyst Use Case |
| :--- | :--- | :--- | :--- |
| **Linux** | Operating System (OS) | An **open-source** (publicly available) operating system that relies on a **command line** (text-based commands) as its primary user interface rather than a graphical interface like Windows or macOS. | Examining system logs to investigate anomalies (e.g., reviewing an error log during uncommonly high network traffic). |
| **SQL** | Programming Language | **Structured Query Language**—used to create, interact with, and request information from a **database**. | Filtering through millions of data points in a database to retrieve specific security-relevant records. |
| **Python** | Programming Language | A general-purpose programming language used to automate complex workflows. | Executing repetitive, time-consuming tasks that require a high level of detail and accuracy. |

### Key Definitions

* **Database:** An organized collection of information or data.
* **Open-Source:** Software whose source code is publicly available to view, use, and modify.

> **Exam Traps:**
> - **Linux is an OS, not a language:** Even though analysts interact with Linux using text-based commands on the command line, Linux is an **operating system**, whereas **SQL** and **Python** are **programming languages**.
> - **SQL vs. Python:** Use **SQL** when the task specifically involves *querying or filtering data inside a database*; use **Python** for *automating repetitive, detail-heavy scripts and tasks*.


## Defensive & Assessment Tools and Concepts

### Granular Definitions (Programming & OS Addendum)

* **Automation:** The use of technology to reduce human and manual effort in performing common, repetitive tasks.
* **Data Point:** A specific piece of information within a database.
* **Operating System (OS):** The interface between computer hardware and the user (e.g., Linux, macOS, Windows).
* **Command:** An instruction telling the computer to perform a specific action.
* **Command-Line Interface (CLI):** A text-based user interface that uses typed commands to interact with the computer.

### Core Defensive & Testing Tools

| Concept / Tool | Also Known As | Definition & Mechanism | Primary Security Goal |
| :--- | :--- | :--- | :--- |
| **Antivirus Software** | Anti-malware | A software program that scans a device (including device memory) for patterns indicating malware to prevent, detect, and eliminate viruses and malware. | Endpoint malware prevention and removal. |
| **Intrusion Detection System (IDS)** | — | An application that monitors system activity and scans/analyzes **network packets** (small units of data traveling across a network) to alert on possible intrusions, theft, or unauthorized access. | Early threat and intrusion alerting. |
| **Penetration Testing** | Pen testing | A simulated attack conducted as a thorough risk assessment to uncover weaknesses across systems, networks, websites, applications, and processes. | Identifying both **external and internal** threats and vulnerabilities before attackers do. |
| **Web Vulnerability** | — | A unique flaw in a web application that a threat actor can exploit with malicious code or behavior to gain unauthorized access, steal data, or deploy malware. | Tracked via the **OWASP Top 10** (Open Web Application Security Project) to prioritize critical web app risks. |

### Encryption vs. Encoding

* **Encryption:** The process of converting readable **plaintext** (unencrypted information) into unreadable **secure ciphertext** (cryptographically encoded data) so unauthorized users cannot decode it.
  * **Primary Goal:** Ensuring the **confidentiality** of private data.
* **Encoding:** Converts data using a **public conversion algorithm** so systems that rely on different data representations can properly read and share information.

> **Exam Trap (Encryption vs. Encoding):** Do not confuse encryption with encoding. **Encryption** protects *confidentiality* by hiding data from unauthorized parties, whereas **encoding** uses a *public algorithm* strictly for data compatibility and interoperability between systems—it provides **zero security or secrecy**.


## Module 4 Glossary

| Term | Definition |
| :--- | :--- |
| **Antivirus Software** | A software program used to prevent, detect, and eliminate malware and viruses. |
| **Database** | An organized collection of information or data. |
| **Data Point** | A specific piece of information. |
| **Intrusion Detection System (IDS)** | An application that monitors system activity and alerts on possible intrusions. |
| **Linux** | An open-source operating system. |
| **Log** | A record of events that occur within an organization's systems. |
| **Network Protocol Analyzer (Packet Sniffer)** | A tool designed to capture and analyze data traffic within a network. |
| **Order of Volatility** | A sequence outlining the order of data that must be preserved from first to last. |
| **Programming** | A process that can be used to create a specific set of instructions for a computer to execute tasks. |
| **Protecting and Preserving Evidence** | The process of properly working with fragile and volatile digital evidence. |
| **Security Information and Event Management (SIEM)** | An application that collects and analyzes log data to monitor critical activities in an organization. |
| **SQL (Structured Query Language)** | A query language used to create, interact with, and request information from a database. |

> **Exam Trap (SIEM vs. IDS vs. Packet Sniffer):** Keep the three monitoring tools separate by what they inspect—a **SIEM** collects and analyzes *system event logs*, an **IDS** monitors *system activity* and alerts on intrusions, and a **network protocol analyzer (packet sniffer)** captures and inspects live *network data traffic*.


