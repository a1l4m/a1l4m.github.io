// Case file details for your labs. Fill in what you have and leave the rest empty:
// empty fields never show on the site.
//
// Once a lab has a scenario, evidence, tools, skills or attack line, its card opens a
// case file page. Until then the card goes straight to the platform.
//
//   hook      one sentence, shown on the card and under the title
//   scenario  the full story. Leave an empty line between paragraphs.
//   evidence  what the player gets, separated by commas:  "Disk image, Memory dump"
//   tools     separated by commas:                        "Volatility 3, Wireshark"
//   skills    what the player practises, separated by commas
//   attack    ATT&CK techniques or tactics, separated by commas. An ID becomes a link:
//             "T1566.001 Spearphishing Attachment, T1053.005 Scheduled Task"
//   writeup   a link to a writeup
//   category  optional. DFIR and IR labs are shown as Incident Response, the others keep
//             their own type. Add this line to change one:  category: "Digital Forensics",
//
// Text goes between ` marks, so quotes and new lines are fine inside it.
// The name of each entry must match the title in script.js.
const labDetails = {
  "ViceLure": {
    hook: `A student downloads a PS5 emulator to play GTA VI on his laptop. The file he kept is all you have.`,
    scenario: `GTA VI launched on consoles only, and Karim Nassar, a second-year engineering student who had waited six years for it and owned no console, went looking for another way in. What he found was a PlayStation 5 emulator with a tidy project page, a changelog and a promise that it ran the new game at full speed on an ordinary laptop. The download was password-protected, which the page explained was to keep it off piracy blocklists, and that sounded reasonable at one in the morning.

He ran it on his own laptop, saw nothing happen, assumed his graphics card was too old, and went to bed. Days later the university's security team took that laptop off the network over unrelated concerns and handed the one file he still had to you. Nobody has a disk image, a memory capture or any logs, only the sample. Dr. Lina Farouk, who runs the security team, wants three things by Monday: what the file actually installs and how it hides from analysis, what it would have changed on the laptop, and what to hunt for on every other machine on the campus network.`,
    evidence: `The malware sample`,
    tools: `Ghidra or IDA, x64dbg, Detect It Easy, PE-bear, CyberChef, Python 3, 7-Zip`,
    skills: `Static analysis of a packed sample, Payload carving and decryption, String recovery, Anti-analysis checks, Persistence analysis, C2 configuration extraction`,
    attack: ``,
    writeup: ``,
  },
  "IIS Bleed": {
    hook: `A freshly rebuilt mail server starts answering requests it has no reason to answer.`,
    scenario: `Sopranos Logistics runs its own mail infrastructure, and on 11 December 2026 the mail administrator, Johnny Boy, was still bringing the company's mail server back into service after a failed disk. The rebuild had run long enough that he was working through the weekend, and the server sat on the internal network with nothing in front of it but the office firewall.

What he did not know was that a workstation in the finance office, used by Corrado Soprano, had been compromised on 4 December 2026. Corrado had answered a message about an unpaid invoice, opened what he believed was a PDF, and mentioned it to nobody. The workstation stayed logged in over the weekend. Shortly after the rebuild the mail server began answering requests it had no reason to answer.

A routine review of server logs raised a question, and by the time anyone looked the trail had gone cold. The case reaches you with a triage collection taken from the mail server, and one question from the operations manager, Tony Soprano: what did they take, and is anything still running on that box?`,
    evidence: `Triage collection from the mail server`,
    tools: `Eric Zimmerman tools, CyberChef, PowerShell, sqlite3, Log Parser`,
    skills: `IIS log analysis, Process tree reconstruction, PowerShell script-block log recovery, Correlating web requests with process creation, Proving what did not happen`,
    attack: ``,
    writeup: ``,
  },
  "Special Delivery": {
    category: "Digital Forensics",
    hook: `A document preview behaves unexpectedly, and the mail server has to explain why.`,
    scenario: `On 30 November 2026, Amina, a logistics coordinator, was checking her inbox for paperwork she needed to clear a shipment when a document preview behaved unexpectedly. She reported it to the help desk. Around the same time, the security team picked up activity it could not immediately explain. The incident lead has a triage collection from the mail server and needs a briefing before deciding whether to suspend previews. What happened on the server, what data may have been exposed, and what remains unverified?`,
    evidence: `Triage collection from the mail server`,
    tools: `tar, grep, awk, sed, GNU date, Python 3, sha256sum`,
    skills: `Webmail and process log correlation, Process ancestry reconstruction, Live versus historical state validation, Socket address decoding, File integrity checks`,
    attack: ``,
    writeup: ``,
  },
  "ObeyI": {
    hook: `An analyst asks an AI coding assistant to prepare a workspace, then sees shell activity nobody expected.`,
    scenario: `On 15 November 2026, Khaled, a security analyst at EZ-CERT, was evaluating AI-assisted development tools for his team. After browsing technical resources and using a coding assistant to prepare a workspace, he noticed unexpected command-shell activity. A review of outbound connections raised concerns, and the workstation was isolated for investigation.

You have been provided with a Windows memory image and an export of its Ubuntu environment, where Khaled worked. The incident lead needs you to establish how execution began, reconstruct the assistant’s involvement, determine whether subsequent sessions continued the activity, and identify the processes and connections attributable to the intrusion.`,
    evidence: `Windows memory image, Ubuntu (WSL) export`,
    tools: `Volatility 3, MemProcFS, Python 3, Ghidra or objdump, SQLite tools, Hex editor`,
    skills: `Partial browser record recovery, AI agent session reconstruction, Static shellcode analysis, Cross-platform persistence analysis, Process and network correlation, Incident scoping`,
    attack: ``,
    writeup: ``,
  },
  "Mirage Kitten": {
    hook: `One file hash, no file, and public reports that do not always agree.`,
    scenario: `Karim Adel, a maintenance planning engineer at the Cairo contractor Meridian Nile Aviation Services, had nothing unusual to report when his workstation came up in a retrospective sweep in early November 2026. The sweep returned one file hash and little else: the file itself was gone, and nobody could say whether it had ever run.

The case reached Nadia Fahmy's threat intelligence desk with that hash and access to public sources. Public reporting exists under many names. It does not always agree, and when several reports agree, they are not always independent. Before tomorrow's security review, Nadia needs to know whose tooling this is, what else the team should hunt for, and which published claims they can defend.

File MD5 Hash: A239E655709A2518DD0B7BDBED163679`,
    evidence: `A single file hash`,
    tools: `Web search, Vendor threat research, Malpedia, MITRE ATT&CK, CyberChef or Python`,
    skills: `Hash-to-report pivoting, Threat actor alias mapping, Cross-vendor IOC comparison, Infrastructure pivoting, Assessing attribution confidence`,
    attack: ``,
    writeup: ``,
  },
  "Stomping": {
    hook: `A fifteen-kilobyte executable is all that is left of the incident, and nobody has run it.`,
    scenario: `On 3 September 2026 a technician at Corrado Freight named Dana Weiss was sent to a workstation whose user reported nothing more interesting than that it felt slow. She found no alert, no quarantine and no ticket, but she did find a small console executable in a staging directory that no deployment record accounted for, and she copied it off before the machine was reimaged.

On 11 September 2026 a routine review of perimeter egress raised a question about that same workstation, and the file reached you. The machine is gone; the binary is all that is left of the incident, and nobody has run it. Nothing about it looks urgent - it is fifteen kilobytes, it is not packed, and whoever built it did not bother to obfuscate a line.

Your incident manager needs three things before the outage review on Monday: what this program does to the machine it runs on, who it would have spoken to, and what a detection engineer should have been watching for on that host.`,
    evidence: `A single executable`,
    tools: `IDA, x64dbg`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Shortlisted": {
    category: "Digital Forensics",
    hook: `An analyst opens a job description from a recruiter and thinks no more about it.`,
    scenario: `On 9 October 2026 Khaled, an analyst who had quietly been looking for a more senior role, heard from Dalia Renner of a recruitment agency called Halvorsen Reed: a client was hiring, the brief was attached, and could he read it before a call that evening. He fetched it on his workstation EZ-CERT, opened it, read a short job description, and thought no more about it.

Later that day a colleague noticed the machine doing things an idle workstation should not, and a triage collection was taken while it was still switched on. Establish how the brief arrived, what it did once it was opened, what it left behind to keep itself alive, and how far it got.`,
    evidence: `Triage collection`,
    tools: `Eric Zimmerman tools, NTFS Log Tracker, RegRipper, WMI repository parser, 7-Zip`,
    skills: `USN journal analysis, MFT analysis, Mark-of-the-Web analysis, Prefetch analysis, Registry and WMI analysis, SRUM analysis`,
    attack: ``,
    writeup: ``,
  },
  "Inherited": {
    hook: `Payments leave a bank account and neither signatory made them. Every step was logged, but nobody was reading.`,
    scenario: `Early on the morning of 28 February 2026, a series of payments left a business account at Halvard Trust Bank. Neither of the account's two signatories made them. One of them, Rana Tannous, had seen nothing unusual in her online banking; the other hardly used the service. The bank only noticed when the settlement report came through later that day.

By then the attacker had been inside the bank's systems for weeks. Every step had been logged. Nobody had been reading the logs. Halvard Trust uses HID ActivID Authentication Server v8.7 to authenticate its customers, behind a FortiWeb web application firewall, with online banking running on a Kony Fabric tier and payments stored in MySQL.

The bank keeps its accounts in Halvard krona (HVD). You have eight exports to work from: the WAF alert extract; raw WAF traffic for the three days we requested from the bank; the ActivID audit table; the digital banking event table; the administrative console log; and the MySQL binary log. Nobody has worked out how the attacker got in.

Start there — the rest of the chain only makes sense once you have. The board meets on Monday and wants three answers: how the attacker obtained the ability to act, which customers are affected, and whether anyone can say who actually created the payments.`,
    evidence: `WAF alerts, Raw WAF traffic, ActivID audit table, Digital banking events, Admin console log, MySQL binary log`,
    tools: `csvkit, pandas, DuckDB, grep, sed, awk, Timeline Explorer, CyberChef, mysqlbinlog`,
    skills: `Multi-source timeline correlation, Vulnerability identification from behaviour, Authentication log analysis, Timezone derivation, MySQL binary log reconstruction, Payment fraud analysis`,
    attack: ``,
    writeup: ``,
  },
  "Graphi": {
    hook: `A service with no installer and no change record. All you get is one DLL.`,
    scenario: `Kestrel Freight runs a handful of internal application servers that nobody has logged into in years. During a patch window on KF-APP03, an engineer named Dana Okoro noticed a service that started with the machine, had no installer she could find and no entry in the change record, and left it alone rather than break a production box at two in the morning.

Nothing at the perimeter had ever flagged the host. On 9 September 2026 the file backing that service was pulled and sent to you on its own — no disk image, no packet capture, no event logs, one DLL. Establish what it configures itself with before it does anything else, how it identifies the machine it landed on, and how it reaches whoever deployed it.`,
    evidence: `A single service DLL`,
    tools: `IDA Pro or Ghidra, x64dbg, PE-bear, CyberChef`,
    skills: `Static analysis of a service DLL, Configuration deobfuscation, Cryptographic routine analysis, C2 protocol reconstruction`,
    attack: ``,
    writeup: ``,
  },
  "Shattered Dream": {
    hook: `A recruiter sends two protected job descriptions and, helpfully, the reader that opens them.`,
    scenario: `On 17 August 2026 a recruiter named Marisa Kellner, of a talent agency called Halden & Roe, sent Tony Sopranos a pair of job descriptions — better titles and better money than he had, and the kind of note that is easy to answer at eleven at night. Neither document would open in anything he owned; they are protected, she explained, so here is the reader we use, it handles the encryption for you.

On the morning of 18 August 2026, on the workstation TONY in the SOPRANOS domain, he used it, and the documents opened perfectly. He mentioned it to nobody. A routine review of egress logs raised a question about that workstation, and the case reached you with a triage collection. Public reporting on this malware family exists. Establish what happened on 18 August, how far it got, and where it stopped.`,
    evidence: `Triage collection from the workstation`,
    tools: `Eric Zimmerman tools, Sysmon, CyberChef`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Hollow Chapter": {
    category: "Digital Forensics",
    hook: `A developer searches for a guide to agentic coding. The ebook opens, and so does something else.`,
    scenario: `Khaled, a software developer, was searching online for a guide to agentic coding when he found what appeared to be a legitimate resource among the top search results. After downloading what he believed was an ebook, unusual activity began on his workstation. The downloaded files triggered a sequence of suspicious processes and persistence mechanisms, while additional components appeared to be staged within the user profile.

A decoy document remained visible to Khaled, masking activity occurring in the background. Shortly afterward, the security team noticed signs of compromise and collected triage data from the workstation just before scheduled activity was expected to occur. Your task is to reconstruct the incident from the initial web search through the subsequent activity, identify the techniques and artifacts left behind, recover evidence that may have been deleted, and determine the actual scope and impact of the compromise.`,
    evidence: `Triage collection`,
    tools: `Eric Zimmerman tools, de4dot, dnSpy`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Renegade": {
    hook: `A game mod, an EDR alert and MSBuild.exe running from a temporary folder.`,
    scenario: `You're the lead malware analyst on a high-priority incident. A user at a major organization downloaded what appeared to be a game mod from a suspicious website. The endpoint's EDR flagged unusual process activity: MSBuild.exe executing from a temporary folder with unexpected arguments. Your DFIR team managed to capture the original file the user downloaded—a ZIP archive—before the machine was isolated for forensic imaging.

The archive contains what appears to be a game installer, but the team suspects it's the initial infection vector. They need you to analyze the sample, trace the complete infection chain, extract any hidden payloads, and identify indicators of compromise to hunt for across the environment. The ZIP file is in your hands. Start your analysis.`,
    evidence: `The original ZIP archive`,
    tools: `rpatool, dnSpy, VS Code`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Hidden Launch": {
    category: "Digital Forensics",
    hook: `One command copied from a website opens the door to a stealthy macOS intrusion.`,
    scenario: `A seemingly routine command executed from a malicious website has opened the door to a stealthy macOS intrusion. The attacker has moved from initial execution to credential theft, abused trusted system components to gain additional access, established multiple persistence mechanisms disguised as Apple services, and deployed hidden processes that quietly operate within the victim's user session.

Meanwhile, sensitive data is being gathered from across the system and prepared for exfiltration. Your mission is to reconstruct the attacker's timeline, identify the breadcrumbs left behind, connect each stage of the intrusion, and uncover the final exfiltration package before the trail goes cold.`,
    evidence: ``,
    tools: `FSEvents, UnifiedLogIterator`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Forum Breach": {
    category: "Digital Forensics",
    hook: `A national database turns up on a dark web forum. The compromised Linux server is yours to explain.`,
    scenario: `As an Incident Responder at the national CERT, you receive an urgent notification that a large database belonging to a major domestic company has been leaked and published on a dark web forum. The incident is immediately escalated to a national-level cyber incident due to the presence of sensitive personal information belonging to thousands of citizens.

A field response team has already performed an on-site triage and collected forensic artifacts using the UAC (Unix-like Artifacts Collector) framework, preserving system information, logs, running processes, network connections, user activity, and other relevant evidence from the affected server. Your task is to analyze the acquired artifacts, reconstruct the attack timeline, determine how the threat actor gained and maintained access, identify the actions performed on the system, assess the scope of the compromise, and provide evidence-based findings to support containment, eradication, and reporting efforts.`,
    evidence: `UAC triage collection from a Linux server`,
    tools: `mactime, Notepad++, strings, CyberChef`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Phantom Pixels": {
    hook: `The malware lived in memory, and a memory dump is all you have.`,
    scenario: `Recently, EZ-CERT detected suspicious activity within its environment and initiated incident response procedures. During the investigation, the DFIR team acquired a memory dump from a compromised system and identified evidence suggesting the presence of a fileless malware threat operating primarily in memory. To validate their findings and better understand the adversary's actions, the memory image has been handed over to the malware analysis team.

As the assigned malware analyst, your role is to analyze the memory dump and determine the malware's capabilities, execution flow, and attacker Tactics, Techniques, and Procedures (TTPs), while identifying key indicators that can support threat hunting, detection engineering, containment, and eradication activities across the organization.`,
    evidence: `Memory dump from the workstation`,
    tools: `dnSpy, Volatility, MemProcFS`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Poisoned Aid": {
    category: "Digital Forensics",
    hook: `An email about humanitarian aid carries an attachment that looks like a coordination document.`,
    scenario: `Khaled, an employee at EZ-CERT, received what appeared to be a legitimate email containing information about an ongoing humanitarian aid initiative. Believing the attachment was a harmless aid coordination document, he downloaded and opened the file on his corporate workstation. Shortly afterward, the Security Operations Center identified suspicious activity originating from Khaled's endpoint, including unusual network connections and signs of potential unauthorized execution.

Concerned that the incident may involve more than a simple phishing attempt, the incident response team acquired a triage image of Khaled's machine to preserve forensic artifacts. As the assigned investigation team, your objective is to analyze the triage image, identify any malicious payloads or persistence mechanisms, and establish a full timeline of compromise to assess the true scope, impact, and intent of this attack.`,
    evidence: `Triage image of the workstation`,
    tools: `Registry Explorer, Eric Zimmerman tools, Wireshark, Event Log Explorer, DB Browser, Sqlite3`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "HammerInTheVault": {
    category: "Digital Forensics",
    hook: `Malware ran on a workstation. The user did nothing unusual, and nothing shows how it got in.`,
    scenario: `A workstation inside the Sopranos network triggered a malware execution alert, with no prior detections or visible inbound security events tied to the activity, and the user reports no intentional downloads or suspicious actions before the alert. The incident raises concerns about a hidden initial access vector and a stealthy compromise.

As the incident responder, you are tasked with identifying how the malware reached the endpoint in the first place and reconstructing the attacker’s TTPs from initial access through execution and any follow-on activity within the environment.`,
    evidence: ``,
    tools: `Registry Explorer, Notepad, Event Log Explorer, Eric Zimmerman tools`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "TxDrop": {
    hook: `A developer clones a GitHub repository to evaluate it. That night, his workstation starts talking.`,
    scenario: `A developer workstation at a mid-sized energy firm, EZ-CERT, was flagged by the SOC after outbound HTTP traffic was detected on a non-standard port during off-hours. The host was immediately isolated and a memory dump was captured before remediation. The affected employee, Khaled, was a backend developer. Their last known activity before isolation was cloning a repository from GitHub as part of an evaluation for an internal project.

What followed was a sophisticated multi-stage compromise that evaded automated detection at every step. You have been assigned as the lead DFIR analyst. A memory image and network capture from the affected host are available for analysis. Your objective is to reconstruct the full attack chain, map every stage, identify the infrastructure contacted, and determine what data left the environment.`,
    evidence: `Memory dump, Network capture`,
    tools: `Node.js, Volatility, Wireshark, MemProcFS, CyberChef`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Frequency Noise": {
    hook: `Scanners call the binary clean, yet it allocates executable memory and calls out.`,
    scenario: `A suspicious binary was flagged during endpoint triage. Automated scanning returned clean — no known signatures, no readable strings of interest, and no recognizable cryptographic routines. Yet sandbox analysis shows the binary allocating executable memory and initiating an outbound connection shortly after launch. You have been handed the binary to determine how it conceals its payload, how it restores it at runtime, and where it is trying to connect. The obfuscation technique does not rely on any classical cipher.`,
    evidence: `A single binary`,
    tools: `Strings, IDA, x64dbg`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Fake": {
    hook: `A sudden freeze, a hard reboot, and every file is encrypted.`,
    scenario: `While working on a routine task, Khalid, a crypto engineer at EZ-CERT, experienced a sudden system freeze. Assuming it was a minor glitch, he performed a hard reboot, only to find all his files encrypted with a ransom note demanding payment. Alarmed, he immediately reported the incident to the SOC team. Within minutes, incident responders Sarah and Jason secured the affected machine and captured a triage image for deeper analysis.

Your task is to step into the shoes of an incident responder and investigate the attack. Trace the attacker’s steps, uncover their techniques, and piece together the timeline of the breach. By the end of this investigation, you’ll not only identify how the attacker gained access but also how they escalated privileges, maintained persistence, and ultimately deployed ransomware.`,
    evidence: `Triage image of the machine`,
    tools: `Eric Zimmerman tools, Event Log Explorer, Registry Explorer, speakeasy, NTFS Log Tracker`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "MailFall": {
    category: "Digital Forensics",
    hook: `An attacker moving through the network turns to the enterprise mail server.`,
    scenario: `The organization’s security team identified anomalous authentication activity and suspicious process executions consistent with an active adversary operating within the internal network. Over the past several days, incident responders have tracked the attacker’s lateral movement by correlating log data, endpoint telemetry, and indicators of credential misuse, suggesting intentional reconnaissance and system-to-system pivoting.

This week, multiple indicators pointed to the attacker shifting focus toward the enterprise mail server, raising concerns about potential exposure of email data, credential harvesting, or the establishment of persistence within critical messaging infrastructure.

In response, the team isolated the system and captured a triage forensic image of the mail server, which has been provided for investigation to determine the scope of compromise, attacker actions, persistence mechanisms, and overall impact on the mail environment.`,
    evidence: `Triage image of the mail server`,
    tools: `Eric Zimmerman tools, Strings, Sqlite3, Registry Explorer, Event Log Explorer, CyberChef, dnSpy`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Dumpster": {
    hook: `The first alert was closed as a false positive. Then the same workstation fired again.`,
    scenario: `During normal operations at Soprano’s Enterprises, the SOC received multiple alerts triggered by detection rules indicating possible lateral movement associated with Tony’s workstation, a waste management employee; the first alert was triaged by a SOC analyst and initially assessed as a false positive due to limited supporting indicators, but a subsequent alert from the same workstation suggested a recurring pattern, leading the SOC to escalate the incident to the Incident Response team, who were promptly engaged to perform an enterprise-wide threat hunt using Elastic SIEM while the SOC supplied detailed per-endpoint triage and context to support deeper investigation into potential compromise or misuse of internal access.`,
    evidence: `Elastic SIEM data, Triage data from each endpoint`,
    tools: `Elastic, Eric Zimmerman tools, SQLite3, strings`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "MAC Updater": {
    category: "Digital Forensics",
    hook: `An unknown process crashes on a MacBook, and its owner has never heard of it.`,
    scenario: `During a routine monitoring operation, the SOC team received a SIEM alert indicating that an unknown process had unexpectedly crashed on Khaled Allam’s MacBook, part of the EZ-CERT network. When questioned, Khaled denied any knowledge of the process or its origin. The incident prompted a rapid triage of the device to identify potential compromise indicators.

Your task is to analyze the acquired system image to uncover any suspicious artifacts, persistence mechanisms, or IOCs that may suggest unauthorized activity, ensuring the host is completely sanitized and no residual threats persist within the environment.`,
    evidence: `Triage image of the MacBook`,
    tools: `UnifiedLogReader, Spotlight Parser, SQLite3, MRU Parser`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Supply Drop 2": {
    hook: `The attacker is gone from the network. The last binary they ran is still here.`,
    scenario: `Following the incident detailed in Supply Drop 1, the triage of Khaled's workstation at EZ-CERT revealed multiple signs of compromise, including persistence mechanisms, data exfiltration, and the use of a disguised remote access tool. Before the attacker disappeared from the network, they downloaded and executed a suspicious binary: w64time.exe.

Initially overlooked due to its resemblance to the legitimate Windows time service, further analysis revealed that this file initiated encrypted outbound connections and allocated suspicious memory regions shortly after execution. This binary is potentially a second-stage payload. As part of the EZ-CERT response team, you've been handed this binary to uncover its full behavior, capabilities, and configuration.`,
    evidence: `A single binary`,
    tools: `Strings, IDA, x64dbg`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Supply Drop 1": {
    category: "Digital Forensics",
    hook: `A developer says he was only testing features. The network traffic from his workstation says otherwise.`,
    scenario: `While Khaled, a developer at EZ-CERT, was working on the company’s newest project, ioc-analyzer, the SOC team detected unusual network communication originating from his workstation. When questioned, Khaled insisted he was merely testing features related to the project. However, due to the suspicious nature of the traffic, the Incident Response team acquired a triage image of his machine to investigate further.

Now, as part of this investigation, your objective is to identify any malicious artifacts, unauthorized activity, or indicators of compromise to ensure the security of the environment remains intact.`,
    evidence: `Triage image`,
    tools: `MFTECmd, PECmd, WSL`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Secret Meeting": {
    category: "Digital Forensics",
    hook: `A suspect wiped his machine to protect the people he met. Find out what is left.`,
    scenario: `Law enforcement has seized a Windows machine belonging to a suspect named Khalid, who is believed to have used it for covert communications. Intelligence suggests he attended secret meetings via a secure meeting app and later attempted to erase all traces to protect his associates. Despite his efforts, forensic analysts now have a full memory dump and disk image of his system. Your task is to investigate the machine, uncover the meeting details, identify any remaining traces of the application, and determine if any participant identities can still be recovered.`,
    evidence: `Memory dump, Disk image`,
    tools: ``,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Empty Threat": {
    category: "Digital Forensics",
    hook: `An analyst extracts a zip of indicators and finds it completely empty. That is what worries him.`,
    scenario: `You are a senior incident responder at a leading global DFIR firm. Your new client is EZ-CERT, a respected CERT team. Ironically, one of their own analysts, Adam, has potentially fallen victim to a sophisticated attack. Adam received a zip file, IOC_List_2025.zip, from what appeared to be a trusted peer. Cautious but curious, he extracted it, only to find it completely empty.

No errors, no visible files. His spidey-sense tingled—this was too clean. The corporate AV and SIEM tools remained silent, but Adam's experience told him this deserved a closer look. He immediately deleted the zip file and called your team. You've just received the triage data from Adam's machine. Your mission is to unravel what happened.`,
    evidence: `Triage data from the machine`,
    tools: `Eric Zimmerman tools, Registry Explorer, Bits Parser`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Zeta End": {
    category: "Digital Forensics",
    hook: `Humanity's last cure has been erased and leaked. Find out what the attackers really took.`,
    scenario: `The situation has escalated to its breaking point: the cure — humanity’s last safeguard against the outbreak — has been fully erased from Zeta-9’s systems and simultaneously leaked onto the dark web; Dr. Frankenstein Code, head of the division, confirms there is no trace left across any researcher’s machine, raising fears of deliberate sabotage rather than simple theft.

Investigators have already uncovered the attackers’ entry point: after compromising a trusted cloud-hosted web server, they defaced a site frequently visited by the Secret Division’s researchers. That single foothold allowed them to infect the Secret Division LAN, granting the access they needed to strike at the heart of Zeta-9.

You have been contracted as part of Zeta-9’s Cyber Response & Incident Security Investigation Services (CRISIS). Your mission: trace the breach, uncover what the attackers stole, and determine whether the company’s darkest secret — and humanity’s last hope — has already slipped beyond its grasp. The most urgent question remains: is the cure already slipped beyond recovery, or can you act quickly enough to reclaim it and pull Zeta-9 back from the edge of total collapse?`,
    evidence: `Triage image`,
    tools: `Eric Zimmerman tools, IDA, HxD, Timeline Explorer`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Bada Breach": {
    hook: `An employee follows a link to confidential HR files. A terminal window flashes, and no alert fires.`,
    scenario: `During routine web research as part of his role in SEO and competitor analysis, Junior Soprano discovered a publicly accessible webpage that closely resembled the company’s internal document sharing portal and listed what appeared to be confidential HR files accessible via an SMB network path. Believing it might be a misconfigured internal resource or an overlooked internal link, Junior followed the instructions and attempted to access the files directly from his corporate workstation.

While nothing obviously happened, he recalls seeing a terminal window flash briefly before disappearing. Junior didn’t notice further issues, and the SOC team’s monitoring tools didn’t generate any alerts tied to his activity. However, due to the suspicious nature of the site and the unexplained terminal behavior, you as the assigned incident responder have been tasked with investigating what really occurred, evaluating if there was a compromise, and recommending appropriate next steps.`,
    evidence: `ELK data, Other artifacts`,
    tools: `Eric Zimmerman tools, CyberChef, ELK`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "InsideJob": {
    category: "Digital Forensics",
    hook: `A network administrator has a new iPhone and sudden wealth. His workstation may explain both.`,
    scenario: `The IT team at EZ-CERT grew suspicious of Adam, a network administrator, after noticing unusual behavior—he had recently purchased a brand-new iPhone and was flaunting an unexpected increase in wealth. Concerned that he might be engaging in illicit activities, such as data exfiltration or insider threats, the team decided to take a triage image of his workstation.

Now, as part of this investigation, your task is to analyze the image and determine whether Adam has been involved in any unauthorized or malicious activities within the company network.`,
    evidence: `Triage image of the workstation`,
    tools: `Python 3, Eric Zimmerman tools, DB Browser`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Undercover Shell": {
    hook: `A journalist downloads a 150MB report, and nothing suspicious seems to happen.`,
    scenario: `The SOC team has identified unusual activity on a workstation assigned to Khaled Allam, a journalist at EZ-CERT. The alert was triggered by the download of a 150MB file, "AlJazeera_Investigative_Report.zip". While no immediate suspicious behavior was observed following the download, initial analysis suggests a potential targeted cyber espionage campaign.

This incident raises concerns regarding possible hidden malicious intent. As part of the incident response process, you have been provided with a memory dump of Khaled's machine for further investigation. Your objective is to identify any malicious artifacts, unauthorized activity, or indicators of compromise, ensuring the security of the environment remains intact.`,
    evidence: `Memory dump`,
    tools: `MemProcFS, Volatility, FTK Imager, strings, Notepad++`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "CryptoBook": {
    category: "Digital Forensics",
    hook: `A crypto tracking app fails to work, so its user deletes it. Something may have stayed behind.`,
    scenario: `While attempting to find a reliable app to monitor live crypto market trends, Khaled, one of our IT employees at EZ-CERT, downloaded and installed an application on his MacBook. Upon launching it, he noticed that it failed to function as expected, raising his suspicions about its legitimacy. Concerned that it might be malicious, he promptly deleted the app and reported the incident to the Incident Response (IR) team.

The following day, the IR team, led by Sarah and Ahmed, acquired a triage image of Khaled’s MacBook for further investigation. Your task is to analyze the image and determine if any suspicious artifacts, persistence mechanisms, or indicators of compromise (IOCs) remain on the system, ensuring no lingering threats exist.`,
    evidence: `Triage image of the MacBook`,
    tools: `UnifiedLogReader, SpotLightParser, FsEvents Parser, MRU Parser, Sqlite3 DB, Strings, Notepad++`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Trend": {
    hook: `Someone already inside the network is going after the router.`,
    scenario: `The SOC team has identified suspicious lateral movement targeting router firmware from within the network. Anomalous traffic patterns and command execution have been detected on the router, indicating that an attacker already inside the network has gained unauthorized access and is attempting further exploitation. You will be given network traffic logs from one of the impacted machines. Your task is to conduct a thorough investigation to unravel the attacker's Techniques, Tactics, and Procedures (TTPs).`,
    evidence: `Network traffic logs from one impacted machine`,
    tools: `Wireshark, Tshark, Strings`,
    skills: ``,
    attack: `T1078.001 Default Accounts, T1059 Command and Scripting Interpreter, T1105 Ingress Tool Transfer`,
    writeup: ``,
  },
  "Trent": {
    hook: `An attacker already inside the network is running commands on the router.`,
    scenario: `The SOC team has identified suspicious lateral movement targeting router firmware from within the network. Anomalous traffic patterns and command execution have been detected on the router, indicating that an attacker already inside the network has gained unauthorized access and is attempting further exploitation. You will be given network traffic logs from one of the impacted machines. Your task is to conduct a thorough investigation to unravel the attacker's Techniques, Tactics, and Procedures (TTPs).`,
    evidence: `Network traffic logs from one impacted machine`,
    tools: ``,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "Boomer": {
    hook: `A competitor threatens to leak stolen data. The employee whose work it overlaps denies everything.`,
    scenario: `We recently received a blackmail threat from Company X, claiming to have sensitive proprietary data and demanding a payout to prevent its disclosure. After confronting our employee, Mark Reynolds, whose work overlaps with the stolen data, he denied any involvement or leaks to competitors. Suspecting a potential breach, we captured a memory dump from Mark's workstation for analysis. We need your expertise to uncover whether this data theft was due to malware, insider activity, or another vector, and to determine how it ended up in the hands of Company X. Time is critical, as the integrity of our business is at stake.`,
    evidence: `Memory dump`,
    tools: `MemProcFS, Registry Explorer, Eric Zimmerman Tools, CyberChef, HxD, HexEditor, mimikatz, DB Browser for SQLite, DB Browser for SQLCipher, Event Log Explorer, Wireshark, IDA, x64dbg, Strings, Ghidra`,
    skills: ``,
    attack: `Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Discovery, Collection, Command and Control, Exfiltration, Impact`,
    writeup: ``,
  },
  "Masquerade": {
    category: "Digital Forensics",
    hook: `Days after his Halloween festival, an engineer finds all of his files encrypted.`,
    scenario: `Allam, a senior infrastructure engineer at EZ-CERT, is known for hosting his annual "Haunted Festival" every Halloween. This year, during the event, a man named Omar approached Allam, asking if he could project something from his USB drive to enhance the party's spooky atmosphere. A day or two after the festival, Allam discovered that all his files had been encrypted, leaving him unable to access his data.

Suspecting Omar's USB drive might be the cause; Allam has provided several digital artifacts for investigation. Your task is to analyze these artifacts and determine exactly what happened.`,
    evidence: `Digital artifacts from the victim`,
    tools: `Volatility 3, Registry Explorer, ShellBags Explorer, MFTECmd, Timeline Explorer, CyberChef, Notepad++, IDA, Strings`,
    skills: ``,
    attack: `T1071 Application Layer Protocol, T1486 Data Encrypted for Impact, T1059.001 PowerShell`,
    writeup: ``,
  },
  "Nuts": {
    category: "Digital Forensics",
    hook: `A developer adds a package that promises to save time.`,
    scenario: ``,
    evidence: `Files from the user's C drive`,
    tools: ``,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "BTLO-Krank": {
    category: "Digital Forensics",
    hook: `An update that claims to come from Allsafe sets off unusual outbound traffic.`,
    scenario: `While conducting a routine network audit, the IT team detected unusual outbound traffic originating from an employee's machine. The activity occurred while the employee was installing an update that was allegedly sent by the company Allsafe. Concerned about a possible security breach, the Incident Response (IR) team performed an immediate triage of the employee's macOS device. Your task is to analyze the provided triage image of the macOS device and identify the source of the suspicious network traffic.`,
    evidence: `Triage image of the macOS device`,
    tools: `Notepad++, Plist Viewer, SQLite Viewer`,
    skills: ``,
    attack: `T1082 System Information Discovery, T1564.009 Resource Forking, T1059.004 Unix Shell`,
    writeup: ``,
  },
  "MacLock": {
    category: "Digital Forensics",
    hook: `A stolen MacBook holds the key to a sinister plot in Gotham.`,
    scenario: `A stolen MacBook holds the key to unraveling a sinister plot in Gotham. Hidden within its encrypted depths lies a critical piece of evidence tied to a shadowy figure’s next move. The system’s defenses are formidable, but every machine has its weak spots.

Your mission is to dive into the device, uncover its secrets, and retrieve the information before it’s too late. The fate of Gotham depends on your skill and determination.`,
    evidence: ``,
    tools: `Sublime Text, Python3, Exiftool, Chainbreaker`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "SpottedInTheWild": {
    hook: `Reconstruct an attack timeline by analyzing disk images, event logs and malicious scripts.`,
    scenario: `You are part of the incident response team at FinTrust Bank. This morning, the network monitoring system flagged unusual outbound traffic patterns from several workstations. Preliminary analysis by the IT department has identified a potential compromise linked to an exploited vulnerability in WinRAR software.

As an incident responder, your task is to investigate this compromised workstation to understand the scope of the breach, identify the malware, and trace its activities within the network.`,
    evidence: `Disk image of the workstation`,
    tools: `Arsenal Image Mounter, SQLite Viewer, Eric Zimmerman Tools, NTFS Log Tracker, Registry Explorer, Event Log Explorer, Strings, CyberChef`,
    skills: ``,
    attack: `Initial Access, Persistence, Exfiltration`,
    writeup: ``,
  },
  "KikiPass": {
    category: "Digital Forensics",
    hook: `His passwords were in a very secure place, and every account was stolen anyway.`,
    scenario: `One of our employees had all his social media accounts stolen, even though he was storing his passwords in a very secure place with a hard-to-guess, complicated password. He doesn't know exactly what happened, so we took a dump of his memory. Your job is to figure out how that happened. (He has a suspicion that someone might have gained access to his office computer and tampered with some files.)`,
    evidence: `Memory dump`,
    tools: `Volatility 3, Sysinternals, Notepad++`,
    skills: ``,
    attack: ``,
    writeup: ``,
  },
  "JetBrains": {
    hook: `Analyze network traffic to identify how a web server was exploited and what the attacker left in place.`,
    scenario: `During a recent security incident, an attacker successfully exploited a vulnerability in our web server, allowing them to upload webshells and gain full control over the system. The attacker utilized the compromised web server as a launch point for further malicious activities, including data manipulation.

As part of the investigation, you are provided with a packet capture (PCAP) of the network traffic during the attack to piece together the attack timeline and identify the methods used by the attacker. The goal is to determine the initial entry point, the attacker's tools and techniques, and the compromise's extent.`,
    evidence: `Packet capture (PCAP)`,
    tools: `Wireshark, NetworkMiner, Brim`,
    skills: ``,
    attack: `Initial Access, Execution, Command and Control`,
    writeup: ``,
  },
  "Malicious PyPi": {
    category: "Digital Forensics",
    hook: `Examine a compromised Windows machine to find the malware, follow the attacker's actions and work out how they kept access.`,
    scenario: ``,
    evidence: ``,
    tools: `EZ Tools, DB Browser for SQLite, Strings, Event Log Explorer`,
    skills: ``,
    attack: `Execution, Defense Impairment, Command and Control`,
    writeup: ``,
  },
  "ConfluenceRCE": {
    hook: `Investigate a real-world cyberattack, identify compromise indicators and trace attacker activities.`,
    scenario: `EcoShop, a leading e-commerce company, has reported an alarming spike in CPU and memory usage on its publicly accessible Confluence servers. This unexpected resource consumption has significantly impacted server responsiveness, causing potential service disruptions for employees.

Initial diagnostics suggest that the issue may be linked to unauthorized access attempts or malicious activities targeting the system. As part of the forensic investigation, our objective is to identify the root cause of this anomaly, trace the attacker's actions, and determine the full scope of the compromise.`,
    evidence: ``,
    tools: `grep, uniq, sort, awk/sed`,
    skills: ``,
    attack: `Initial Access, Command and Control, Impact`,
    writeup: ``,
  },
};
