## Security Frameworks & Controls

When responding to suspicious network activity or planning defenses, analysts start by identifying **critical assets and risks**, then apply appropriate frameworks and controls.

### Core Definitions

* **Security Frameworks:** Guidelines used for building plans to mitigate risks and threats to data and privacy. They provide a structured approach to implementing a security lifecycle.
* **Security Lifecycle:** A constantly evolving set of policies and standards defining how an organization manages risks, follows established guidelines, and meets regulatory compliance.
* **Security Controls:** Safeguards designed to reduce specific security risks (e.g., using software to automatically assign and track mandatory employee privacy training to lower data breach risk).
* **GDPR (General Data Protection Regulation):** An E.U. data protection law granting European citizens greater control over their personal data.

### Primary Purposes of Security Frameworks

* Protecting **personally identifiable information (PII)**
* Securing **financial information**
* Identifying **security weaknesses**
* Managing **organizational risks**
* Aligning **security with business goals**

### Four Core Components of Security Frameworks

| Step | Core Component | Practical Example (GDPR Compliance) |
| :--- | :--- | :--- |
| **1** | **Identifying & Documenting Security Goals** | Defining a goal to align with GDPR and documenting areas where the organization is currently out of compliance. |
| **2** | **Setting Guidelines to Achieve Goals** | Developing new organizational policies for how to handle individual user data requests. |
| **3** | **Implementing Strong Security Processes** | Designing procedures to fulfill verified user requests (such as updating or deleting social media profile data). |
| **4** | **Monitoring & Communicating Results** | Continuously monitoring the internal network and reporting potential GDPR compliance issues to a manager or compliance officer. |

> **Exam Distinction (Framework vs. Control):** A **framework** is the overarching *guideline/plan* (e.g., aligning with GDPR or requiring privacy training), while a **control** is the concrete *safeguard* put in place to reduce a specific risk (e.g., an automated tool that assigns and tracks training completion).


## The CIA Triad, Assets, and NIST CSF

### The CIA Triad

A foundational security model that guides how organizations evaluate risk when designing systems and security policies.

| Pillar | Definition | Practical Control / Example |
| :--- | :--- | :--- |
| **Confidentiality** | Only authorized users can access specific assets or data. | Enforcing strict **access controls** that define who can and cannot view sensitive data. |
| **Integrity** | Data is **correct, authentic, and reliable**. | Using **encryption** to protect data from unauthorized tampering or modification. |
| **Availability** | Data is accessible to those who are authorized to access it when needed. | Ensuring authorized staff have reliable access to the specific data required to perform their jobs. |

### Assets & Risk-Based Controls

* **Asset:** Any item perceived as having value to an organization, where value is determined by the **cost** associated with it.
* **Risk Prioritization:** Higher-value assets carry greater risk and require tighter security controls.
  * *High-value asset:* An application storing SSNs or bank account details (requires strict controls).
  * *Low-value asset:* A website hosting publicly available news content (requires fewer restrictions).

### NIST Cybersecurity Framework (NIST CSF)

* **Developer:** U.S. National Institute of Standards and Technology (NIST).
* **Definition:** A **voluntary** framework consisting of standards, guidelines, and best practices to manage cybersecurity risk.
* **Primary Use:** Serves as an organizational baseline for managing both **short-term and long-term risk**.

### Mitigating High-Risk Insider Threats

* **Disgruntled Employees:** Considered among the most dangerous threat actors because they already possess **authorized access** to sensitive information and know exactly where it lives.
* **Mitigation:** Combine the principle of **availability** with framework-based guidelines to restrict staff strictly to the data needed to perform their job duties.
* **Global Perspective:** Because threat actors operate worldwide, a diverse security workforce provides varied perspectives that help identify attacker intentions and mitigate malicious activity.

> **Exam Trap:** Remember that the **NIST CSF** is **voluntary** (not a mandatory law like GDPR or HIPAA). Also note that while encryption is commonly tied to confidentiality, this course specifically highlights **encryption** as a control to protect **integrity** (preventing tampering).


## Major Frameworks, Controls & Compliance Standards

Organizations combine **frameworks**, **controls**, and **compliance regulations** to minimize risk—the more closely an organization aligns with compliance standards, the lower its overall risk.

### Voluntary Frameworks & Control Sets

| Framework / Org | Full Name | Scope & Purpose |
| :--- | :--- | :--- |
| **NIST CSF** | NIST Cybersecurity Framework | Voluntary U.S.-developed standards, guidelines, and best practices for managing cybersecurity risk. |
| **NIST RMF** | NIST Risk Management Framework | Voluntary NIST framework focused on structured organizational risk management. |
| **CIS** | Center for Internet Security | Nonprofit providing actionable security controls to safeguard systems/networks, strengthen defense plans, and guide incident response. |
| **ISO** | International Organization for Standardization | Establishes cross-border international standards for technology, manufacturing, and management (improving processes for planning, services, waste, and staff retention). |
| **HITRUST** | Health Information Trust Alliance | A security framework and assurance program designed to help organizations achieve and demonstrate **HIPAA** compliance. |

### Regulatory Compliance & Industry Standards

| Standard / Law | Full Name | Jurisdiction / Sector | Core Requirements & Objective |
| :--- | :--- | :--- | :--- |
| **GDPR** | General Data Protection Regulation | E.U. residents' data (**inside and outside** E.U. territory) | Protects data processing and privacy rights; requires transparency on what data is held and why; enforces a **72-hour breach notification** rule to affected citizens or faces fines. |
| **HIPAA** | Health Insurance Portability and Accountability Act (1996) | U.S. Healthcare | Federal law prohibiting sharing patient **PHI** without consent; legally requires notifying patients of breaches to prevent identity theft and insurance fraud. |
| **PCI DSS** | Payment Card Industry Data Security Standard | International (Payment Cards) | Secures environments that **store, accept, process, or transmit** credit card information to reduce credit card fraud. |
| **FERC-NERC** | Federal Energy Regulatory Commission – North American Electric Reliability Corporation | U.S. & North American Power Grid | Requires electricity/grid organizations to prepare for, mitigate, and report grid security incidents; legally mandates adherence to FERC's **Critical Infrastructure Protection (CIP) Reliability Standards**. |
| **FedRAMP** | Federal Risk and Authorization Management Program | U.S. Federal Government & Cloud Providers | Standardizes security assessment, authorization, monitoring, and handling of **cloud services and products** across government and third-party cloud vendors. |
| **SOC 1 & SOC 2** | System and Organization Controls (Type 1 & Type 2) | Auditing / Financial & Data Compliance | Developed by the **AICPA** auditing standards board; reports assessing user access policies across all levels (associate, supervisor, manager, executive, vendor) to evaluate financial compliance, fraud risk, confidentiality, privacy, integrity, availability, and data safety. |

### Deep-Dive Details & Definitions

* **HIPAA's Three Governing Rules:**
  1. **Privacy**
  2. **Security**
  3. **Breach Notification**
* **PHI (Protected Health Information):** Information relating to an individual's **past, present, or future** physical or mental health/condition, care plans, or payments for care.
* **AICPA:** American Institute of Certified Public Accountants (developer of SOC 1 and SOC 2 auditing standards).

> **Exam Traps:**
> - **GDPR Scope & Clock:** GDPR protects E.U. citizens' data *even outside E.U. territory*, and mandates breach notification within **72 hours**.
> - **SOC Acronym Collision:** Do not confuse **SOC 1 / SOC 2** (*System and Organization Controls*—AICPA audit reports) with a **SOC** (*Security Operations Center*—a security monitoring team).
> - **HIPAA vs. HITRUST:** **HIPAA** is the U.S. federal *law*, while **HITRUST** is the *framework/assurance program* used to meet HIPAA compliance.

### Further Standards to Research

* **GLBA** (Gramm-Leach-Bliley Act)
* **SOX** (Sarbanes-Oxley Act)


## PII Governance & Legal Obligations

### Core Stewardship Principles

* **Deliberate Handling:** Organizations collecting PII on behalf of others must be intentional about how it is processed and stored.
* **Continuous Visibility:** Security teams must always know *where* PII is stored and which legal or regulatory obligations apply to that data.

### Consequences of Failing PII Obligations

1. **Regulatory Scrutiny:** Government regulators begin investigating the organization's data-handling practices.
2. **Customer & Partner Pressure:** Consumers, customers, and business partners directly question how their sensitive data is managed, straining trust and business relationships.
3. **Legal Action:** Victims of cybersecurity incidents increasingly file lawsuits against organizations for mishandling their data.

### Navigating Multi-Jurisdictional Laws

* **Layered Regulations:** PII handling laws vary significantly across countries, states, and counties.
* **Staying Updated:** Consult official government websites for the specific jurisdiction in question to track published laws and compliance requirements.
* **Escalating Legal Questions:** Always consult **legal counsel for the specific jurisdiction** involved rather than assuming your local laws apply.

> **Key Takeaway:** Security analysts are expected to be *aware* that multi-jurisdictional privacy laws exist, not to interpret them independently—specific legal questions must be referred to qualified legal counsel in that jurisdiction.


## Security Ethics

### Core Ethical Duty & Privilege

* **Security Ethics:** Guidelines for making appropriate decisions as a security professional.
* **Stewardship of Elevated Access:** Security teams are typically entrusted with broader access to sensitive systems and data than general employees. Analysts must respect that privilege and must not abuse elevated permissions (e.g., granting themselves access to payroll records).
* **Impartiality:** Analysts must remain unbiased and follow established organizational policies and protocols regardless of personal relationships—including when an investigation reveals that a friend or coworker committed an unauthorized data transfer.

### Three Core Ethical Principles

| Ethical Principle | Definition | Violation Example | Potential Consequences |
| :--- | :--- | :--- | :--- |
| **Confidentiality** | Ethical duty to keep proprietary or private information (such as PII) safe and restricted to authorized channels. | Provisioning computer system access for a coworker outside properly documented approval channels. | Disciplinary reprimands, loss of professional reputation, and legal repercussions for both individuals. |
| **Privacy Protections** | Safeguarding personal information from unauthorized access or use. | Sharing a colleague's home phone number via personal email after hours at a manager's urgent request instead of following secure database policies. | Breach of employee privacy and violation of internal data-handling policies. |
| **The Law** | Rules recognized by a community and enforced by a governing entity. | Leaving physical files containing confidential patient PII/SPII unattended on an open desk while rushing to a meeting, resulting in missing records. | Regulatory compliance violations, legal liability, and exposure of private patient and institutional data. |

> **Exam Trap:** Neither **personal loyalty** (helping a coworker bypass access procedures) nor **authority/urgency** (a manager requesting personal employee data over personal email) justifies bypassing security policy. Additionally, **negligence**—such as leaving sensitive physical files unsecured—is treated as both an ethical failure and a legal/compliance violation when it leads to data loss.


## Counterattacks & Legal Boundaries

Because counterattacking is largely illegal or strongly discouraged for private entities, security teams rely on defensive frameworks and controls (such as the CIA triad) to uphold confidentiality, privacy protections, and the law.

### United States Standpoint on Counterattacks

* **Defense Only:** Under U.S. laws—including the **Computer Fraud and Abuse Act (CFAA) of 1986** and the **Cybersecurity Information Sharing Act (CISA) of 2015**—private individuals and organizations are legally permitted only to **defend**, never to counterattack.
* **Authorized Personnel Only:** The only individuals in the U.S. legally allowed to conduct counterattacks are **approved federal government employees** or **military personnel**.
* **Vigilantism:** Counterattacking by private parties is treated as an act of **vigilantism** (a non-law-enforcement person taking it upon themselves to stop a crime).
* **Escalation & Geopolitical Risks:**
  * Threat actors are criminals, and counterattacks frequently provoke retaliation that escalates damage and harm.
  * If the attacker is a **state-sponsored hacktivist** (someone using hacking for a political goal, such as social change or civil disobedience), a counterattack can trigger severe international consequences.

### International Standpoint (ICJ)

The **International Court of Justice (ICJ)** states that a person or group may counterattack only if **all four** of the following conditions are met:

1. **Targeted Scope:** The counterattack affects *only* the party that attacked first.
2. **Direct Cease-and-Desist:** The counterattack is a direct communication asking the initial attacker to stop.
3. **Non-Escalation:** The counterattack does not escalate the situation.
4. **Reversibility:** The effects of the counterattack can be reversed.

> **Why Organizations Still Avoid Counterattacks:** In practice, these four ICJ parameters are difficult to measure, legal boundaries remain uncertain, and outcomes are hard to control—often leading to worse damage, especially without specialized expertise.

### Analyst Ethical Conduct & Core Obligations

To protect an organization, its infrastructure, and its stakeholders (including meeting legal duties like notifying patients of exposed **PHI** under **HIPAA**), analysts must apply confidentiality, privacy protection, and legal compliance through four daily practices:

* **Impartiality & Lawfulness:** Remain unbiased and conduct all work honestly, responsibly, and with the highest respect for the law.
* **Evidence-Based Integrity:** Be transparent, fair, and rely strictly on factual evidence.
* **Consistent Engagement:** Stay invested in ongoing work so emerging issues are handled appropriately and ethically.
* **Continuous Growth:** Stay informed and continually advance technical skills to strengthen the broader security landscape.

### Reference Resources

* **Tallinn Manual:** An international academic and legal reference examining how international law applies to cyber operations, scenarios, and ethical concerns.

> **Exam Trap:** In the U.S., **only approved federal government employees or military personnel** may legally counterattack—private companies and analysts are restricted strictly to defensive measures under the **CFAA (1986)** and **CISA (2015)**. Also memorize all **four ICJ conditions** (affects only the initial attacker, direct communication to stop, no escalation, reversible effects).


## Ethical Decision-Making in Practice (Case Study)

### Everyday Ethical Pitfalls

In day-to-day operations, unethical behavior frequently stems from **laziness or taking shortcuts** without considering the consequences rather than deliberate malice. Common violations include:

* **Sharing Passwords:** Giving coworkers or unauthorized parties access credentials to internal systems.
* **Disclosing Private Information:** Sharing confidential or personal records outside approved channels.
* **Personal Snooping:** Querying internal databases out of personal curiosity (e.g., looking up information on friends, acquaintances, or celebrities).

### Case Study: Resisting Senior Pressure Without Legal Authorization

* **Scenario:** Shortly after 9/11, a senior executive bypassed standard approval chains and asked a telecommunications database administrator (DBA) to query the company's entire customer text-message database using specific attack-related keywords—**without written authorization or a court order**.
* **Conflict:** Balancing pressure from a high-ranking authority figure during a national crisis against customer privacy rights and legal due process.
* **Appropriate Action:** Decline to run the unauthorized query and require formal **written documentation / legal authorization** before accessing private customer data, regardless of the requester's seniority.

### Core Decision-Making Rule

When faced with a difficult or high-pressure ethical situation, pause and evaluate the **potential consequences** of your action—both for affected individuals and for legal/organizational compliance—before acting.

> **Exam Trap:** Executive authority or crisis urgency never substitutes for legal authorization. Querying or handing over private user communications without a court order or proper written approval is an ethical and legal violation, even when requested by senior leadership.


## Module 3 Glossary

| Term | Definition |
| :--- | :--- |
| **Asset** | An item perceived as having value to an organization. |
| **Availability** | The idea that data is accessible to those who are authorized to access it. |
| **Compliance** | The process of adhering to internal standards and external regulations. |
| **Confidentiality** | The idea that only authorized users can access specific assets or data. |
| **Confidentiality, Integrity, Availability (CIA) Triad** | A model that helps inform how organizations consider risk when setting up systems and security policies. |
| **Hacktivist** | A person who uses hacking to achieve a political goal. |
| **Health Insurance Portability and Accountability Act (HIPAA)** | A U.S. federal law established to protect patients' health information. |
| **Integrity** | The idea that the data is correct, authentic, and reliable. |
| **National Institute of Standards and Technology (NIST) Cybersecurity Framework (CSF)** | A voluntary framework that consists of standards, guidelines, and best practices to manage cybersecurity risk. |
| **Privacy Protection** | The act of safeguarding personal information from unauthorized use. |
| **Protected Health Information (PHI)** | Information that relates to the past, present, or future physical or mental health or condition of an individual. |
| **Security Architecture** | A type of security design composed of multiple components, such as tools and processes, that are used to protect an organization from risks and external threats. |
| **Security Controls** | Safeguards designed to reduce specific security risks. |
| **Security Ethics** | Guidelines for making appropriate decisions as a security professional. |
| **Security Frameworks** | Guidelines used for building plans to help mitigate risk and threats to data and privacy. |
| **Security Governance** | Practices that help support, define, and direct security efforts of an organization. |
| **Sensitive Personally Identifiable Information (SPII)** | A specific type of PII that falls under stricter handling guidelines. |

> **Exam Trap (Governance vs. Frameworks vs. Architecture):** Keep the three structural terms distinct—**security governance** covers the overarching *practices* that define and direct security efforts, **security frameworks** are the *guidelines* for building risk-mitigation plans, and **security architecture** is the *technical design* (tools and processes) built to protect the organization.


