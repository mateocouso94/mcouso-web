// Website copy in English.
// Edit any sentence here without touching the rest of the code:
// change the quoted text, commit to main, and it will be live on mcouso.es in a few minutes.
import type { PageCopy } from './types';

export const en: PageCopy = {
  nav: [
    ['#stack', 'Expertise'],
    ['#career', 'Experience'],
    ['#network', 'Homelab'],
    ['#notes', 'Projects'],
    ['/en/notes/', 'Notes'],
    ['/en/status/', 'Status'],
    ['#contact', 'Contact'],
  ],

  // --- Hero ---
  role: 'VIRTUALIZATION & INFRASTRUCTURE ENGINEER',
  headline: 'Nine years in IT, building and running infrastructure.',
  intro:
    "I'm Mateo, a systems engineer. Most of my career has been on-premise VMware: I built a datacenter from scratch, from the VLANs and the storage array up to vCenter and backups, and I've migrated more than 100 customers between platforms. These days I also work with Linux, Azure, AWS and Proxmox. I want to keep working in virtualization, storage and backup, and grow in cross-platform migrations (VMware, Proxmox and cloud), building on what I learned in the datacenter.",
  cv: 'DOWNLOAD CV',
  linkedin: 'LINKEDIN PROFILE',
  location: 'SANTIAGO DE COMPOSTELA · GALICIA, SPAIN',
  years: '9+ YEARS IN IT',
  credential: 'VMware VCP-DCV · 2023',
  portraitAlt: 'Portrait of Mateo Couso',

  // --- Console ---
  terminalTitle: 'console · try a command',
  terminalHint: 'Try a command',
  terminalDefault: 'Type status for the live homelab status, or help for the rest.',
  terminalPlaceholder: 'status | deploy | help | whoami',
  shellReady: 'READY',

  // --- Numbers ---
  impactEyebrow: 'BY THE NUMBERS',
  impactItems: [
    { value: '100+', label: 'customers', detail: 'onboarded, run or migrated at cloud.gal' },
    { value: '~1,000', label: 'virtual machines', detail: 'running 24/7 at cloud.gal' },
    { value: '~3,000', label: 'virtual machines', detail: "in DXC's main customer environment" },
    { value: '3', label: 'Pure Storage arrays', detail: 'run from initial setup to vendor support cases' },
  ],

  // --- 01 Expertise ---
  stackEyebrow: 'EXPERTISE',
  stackTitle: 'What I work with.',
  stackIntro:
    "Most of my hours are in virtualization, storage and backup. I use the rest every day, but not as deeply, and I say so in each area.",
  stackHint: 'Pick an area to see the details.',
  detailLabel: 'AREA',
  detailFooterArea: 'AREA OF WORK',
  detailFooterStatus: 'IN USE',
  capabilities: [
    {
      id: 'virtualization',
      title: 'Virtualization & datacenter',
      summary: 'VMware · ESXi · vCenter · Cloud Director',
      body: "This is where most of my experience is. I've installed, configured, upgraded and migrated VMware platforms, starting with the compatibility matrix and server firmware and finishing with customers running on top.",
      details: [
        'ESXi and vCenter 6.5, 7.x and 8.x',
        'Clusters, HA, DRS and VDS',
        'BIOS, firmware, drivers and custom ESXi images',
        'Cross-vCenter migrations and customers on Cloud Director',
        'Patching, version upgrades and compatibility matrices',
        'Some NSX-T, vRealize and Aria, not in depth',
      ],
      tags: ['VMware', 'vSphere', 'ESXi', 'vCenter', 'Cloud Director'],
    },
    {
      id: 'network',
      title: 'Datacenter networking',
      summary: 'VLANs · VDS · switching · Fortinet',
      body: 'The network under the virtualization layer: keeping management, storage, vMotion and customer traffic apart, and each customer isolated from the rest.',
      details: [
        'Management, storage and vMotion VLANs',
        'Datacenter switching and 100 Gb links',
        'One VDS per customer',
        'Isolated management network, reachable only over VPN',
        "Virtual Fortinet firewalls for larger customers (I've used them, but it's not my strongest area)",
      ],
      tags: ['VLAN', 'VDS', 'Switching', 'Fortinet', 'VPN'],
    },
    {
      id: 'storage',
      title: 'Storage',
      summary: 'Pure Storage · SAN · NVMe over RoCE · vSAN',
      body: "I've run three Pure Storage arrays, from initial setup to swapping drives, reviewing failures and opening cases with Pure. I've also worked with Dell, HP and Synology, though less deeply.",
      details: [
        'FlashArray initial setup with Lynxview and port reconfiguration for NVMe over RoCE',
        'Hosts, host groups, volumes and datastore presentation to VMware',
        'Log, alert and snapshot reviews, including checks for suspected ransomware',
        'Drive replacements and support cases with Pure',
        'Data migration between arrays and moving from SAN to vSAN',
      ],
      tags: ['Pure Storage', 'FlashArray', 'NVMe-oF', 'RoCE', 'vSAN'],
    },
    {
      id: 'backup',
      title: 'Backup & recovery',
      summary: 'Veeam · CDP · RPO / RTO · Restic',
      body: 'Backups, replicas and DR with Veeam, plus real recovery tests: bringing the machines up on the other side and checking they work.',
      details: [
        'Veeam Backup & Replication 12.x and 13',
        'CDP, proxies and replication between vCenters',
        'RPO and RTO set per machine',
        'Customer users in vCenter that only see their own resources',
        'Restic with S3 on Linux servers',
      ],
      tags: ['Veeam', 'CDP', 'DR', 'Restic', 'S3'],
    },
    {
      id: 'cloud',
      title: 'Cloud & hybrid infrastructure',
      summary: 'Azure · AWS · Proxmox',
      body: "This is what I'm using most right now and where I want to keep growing. I work with Azure and AWS in production and with Proxmox, and I've moved workloads from Azure to VMware.",
      details: [
        'VM migrations from Azure to VMware',
        'AWS and Azure in production',
        'Azure Functions, App Services, Application Gateway and WAF',
        'Weekly production-to-staging refresh with anonymised data',
        'Key Vault, Bastion and RBAC',
        'Intune (macOS and Windows), Microsoft 365 and Entra ID',
        'VM deployment and documentation on Proxmox',
      ],
      tags: ['Azure', 'AWS', 'Proxmox', 'WAF'],
    },
    {
      id: 'systems',
      title: 'Systems & applications',
      summary: 'Linux · Windows · PostgreSQL · Docker · Nginx',
      body: 'The day-to-day: Linux servers across production, staging and development, and digging through logs to find what is failing, often together with the developers.',
      details: [
        'Linux (mostly Debian) and services with systemd',
        'Docker and Docker Compose',
        'PostgreSQL: permissions, schemas, backups and restores',
        'Java/Tomcat, Nginx, Jenkins and GitLab',
        'HL7 integrations and Bash and Python scripts',
      ],
      tags: ['Linux', 'Docker', 'PostgreSQL', 'Jenkins', 'GitLab'],
    },
    {
      id: 'automation',
      title: 'Automation & monitoring',
      summary: 'PowerShell · PowerCLI · Terraform · Prometheus · Grafana',
      body: "Scripts so I don't repeat by hand what can be automated, and monitoring so I hear about problems before the users do.",
      details: [
        'PowerShell and VMware PowerCLI',
        'vRealize Orchestrator at DXC',
        'Terraform: occasional use at DXC and, in the homelab, Cloudflare managed as code',
        'Ansible in the homelab: both mini PCs described as code and verified with no changes (github.com/mateocouso94/homelab-ansible)',
        'Jenkins, GitLab CI/CD and GitHub Actions',
        'Prometheus, Grafana and Uptime Kuma in the homelab',
        'Automated backups and deployments with Restic and snapshots',
      ],
      tags: ['PowerShell', 'PowerCLI', 'Terraform', 'Ansible', 'Prometheus', 'Grafana'],
    },
  ],

  // --- 02 Experience ---
  careerEyebrow: 'EXPERIENCE',
  careerTitle: "Where I've worked.",
  careerIntro:
    'At cloud.gal I owned projects from start to finish: from the first customer meeting to the follow-ups after go-live, with the design, build, migration and backups in between. Before that, at DXC, I ran VMware clusters for public-sector customers. Since 2026 I have been at Enxenio, focusing more on Linux and cloud.',
  careerCurrent: 'CURRENT',
  careerPast: 'PREVIOUS',
  jobs: [
    {
      period: 'MAR 2026 — PRESENT',
      company: 'Enxenio',
      role: 'Infrastructure & Systems Engineer',
      place: 'A Coruña · Hybrid',
      description:
        'The job here is mostly operations. I run Linux servers across production, staging and development, deploy to AWS and also work with Azure. I build and document VMs on Proxmox, set up Restic backups and snapshots, and automate deployments and routine tasks, such as a weekly production-to-staging refresh with anonymised data. I also manage devices and users with Intune, Microsoft 365 and Entra ID. Lots of log reading: Docker, systemd, Jenkins, GitLab, PostgreSQL. On one project I changed the configuration of a third-party VMware environment to fit what our application needed, acting as the go-between for the customer and our developers.',
    },
    {
      period: 'JUL 2024 — MAR 2026',
      company: 'cloud.gal',
      role: 'Virtualization & Backup Lead',
      place: 'Santiago de Compostela · Hybrid',
      description:
        "I ran projects from start to finish: customer kick-off, requirements, reviewing their existing setup, deployment, hand-holding, backups, tuning and follow-ups. I designed and built the new VMware 8 datacenter and migrated customers into it from the old one. I also handled ESXi upgrades and patching, migrations between vCenters and arrays, from Azure to VMware and onto Cloud Director, and the Veeam and DR projects.",
    },
    {
      period: 'FEB 2023 — JUN 2024',
      company: 'DXC Technology',
      role: 'VMware Systems Administrator',
      place: 'Santiago de Compostela · Remote',
      description:
        'I ran VMware clusters for AMTEGA and CIXTEC: installing and configuring new clusters on Lenovo, Dell and HP servers, lifecycle, patching and VM provisioning. I prepared compatibility matrices, ran and adapted PowerShell scripts, and used vRealize Orchestrator and Terraform. The main customer had about 600 servers and 3,000 virtual machines. I also ran a vSAN stretched cluster across two datacenters: 12 hosts, 6 in each, with a shared vCenter with vCenter HA and affinity rules, so that if a VM went down in one datacenter it would come back up in the other. It never went down.',
    },
    {
      period: 'MAR 2021 — FEB 2023',
      company: 'Landra Sistemas',
      role: 'Level 2 Systems Technician · Roche',
      place: 'Narón',
      description:
        'Level 2 support in hospital environments on Windows and Linux. I reviewed logs, fixed incidents and integrated healthcare applications over HL7. I automated tasks with Python and worked daily with clinical staff and vendors.',
    },
    {
      period: 'JUL 2020 — MAR 2021',
      company: 'Evelb Técnicas',
      role: 'Support Lead',
      place: 'Milladoiro',
      description: 'Application deployments with Git and Jenkins, quality control and infrastructure operations on AWS and GCP.',
    },
    {
      period: 'JUL 2017 — JUL 2020',
      company: 'Plexus Tech · Fermax Electrónica',
      role: 'Project coordination and technical support',
      place: 'Galicia',
      description:
        'Before systems: I coordinated teams of 10 to 15 technicians at Plexus Tech and, before that, was Fermax technical lead for Galicia, with commissioning, troubleshooting and training.',
    },
  ],

  // --- 03 Homelab ---
  labEyebrow: 'HOMELAB',
  labTitle: 'What I run at home.',
  labIntro:
    "Two mini PCs running Debian 13. One handles DNS and DHCP with AdGuard Home and monitors everything with Prometheus, Grafana and Uptime Kuma. The other runs the containers, including this website. I use it to try things I can't break at work. Both machines' configuration is described in Ansible and verified without changing anything. The site reaches the Internet through Cloudflare Tunnel, with no ports open on the router, and it redeploys itself every time I push a change to GitHub. You can see the live service status at mcouso.es/en/status, and everything is backed up nightly to the other mini PC and to Backblaze B2, with a test restore every week. If the power or internet goes out at home, a Raspberry Pi in another home serves the site until the homelab is back.",
  networkCaption: 'LOGICAL DIAGRAM · HOME NETWORK',
  networkNote: "Simplified diagram. I've left out IP addresses and the details of the remote network.",
  networkLabels: {
    wan: 'INTERNET',
    gateway: 'MOVISTAR HGU',
    switch: 'GIGABYTE SWITCH',
    router: 'XIAOMI AX3600',
    host: 'HOMELAB-RED',
    app: 'HOMELAB-APPS',
    remote: 'REMOTE LAN',
    link: 'LAN / UPLINK',
    wifi: 'Wi-Fi · OpenWrt',
    dhcpOff: 'CENTRALIZED DHCP',
    macvlan: 'AdGuard Home · DNS + DHCP',
    monitoring: 'Prometheus · Grafana · exporters · Uptime Kuma',
    portfolio: 'Docker Compose · this site and other apps',
    tunnel: 'SITE-TO-SITE VPN',
    logical: 'LOGICAL TOPOLOGY',
    remoteSite: 'ANOTHER HOME',
    replica: 'Pi 3B · web replica',
  },

  // --- 04 Projects ---
  projectsEyebrow: 'PROJECTS',
  projectsTitle: 'Four projects, in detail.',
  projectsIntro:
    "These are real projects I worked on. I don't name customers or share internal data; everything else is told as it happened.",
  projects: [
    {
      label: 'DESIGN & BUILD · VMWARE 8',
      title: 'A new datacenter from scratch',
      body: 'We needed a new datacenter to move customers into from the old one, which ran vSphere 7. I designed and built it: five Dell hosts with 64-core AMD EPYC 9534 CPUs and 2.25 TB of RAM, Dell switches at 100 Gb and a Pure Storage array over NVMe over RoCE. A single cluster with its own vCenter.',
      approachLabel: 'WHAT I DID',
      approach:
        'All of the VMware side, from the compatibility matrix and firmware to vCenter and the cluster. I initialized the array with Pure and designed the network of each host: two ConnectX-6 cards with SAN, backup and vMotion kept apart, on separate VLANs with MTU 9000. Every customer has its own VDS.',
      outcomeLabel: 'MIGRATION & RESULT',
      outcome:
        'I migrated the customers of the old datacenter into it, deciding which ones moved and when. Restoring a 1 TB backup went from about 20 minutes to 7-8.',
      footer: '5 DELL HOSTS · AMD EPYC · PURE STORAGE · NVMe over RoCE',
      href: '/en/notes/un-datacenter-vmware-desde-cero/',
      tags: ['ESXi 8', 'vCenter', 'Dell', 'Pure Storage', 'Veeam', 'VDS'],
    },
    {
      label: 'MIGRATION · SAN → vSAN',
      title: 'SAN to vSAN without changing the network',
      body: 'A seven-host cluster on a Dell storage array with mixed versions: four hosts on vSphere 6.5 and three on 7.0. It had to move to vSAN on local disks without touching customer networks.',
      approachLabel: 'HOW WE DID IT',
      approach:
        "In phases. We added local disks to the hosts and started with three: we upgraded them, built vSAN on them and began moving VMs. The new cluster was created in a new vCenter, and the VMs moved live with Cross vCenter vMotion. Every host that freed up was upgraded and joined vSAN, until the new 7.0.3 cluster was complete. Same networks and same VLANs throughout.",
      outcomeLabel: 'RESULT',
      outcome:
        'One month of project work and 20 VMs moved live, with no downtime. The whole cluster ended up on all-flash vSAN with 7.0.3, and customer networks never changed.',
      footer: '7 HOSTS · PHASED · 6.5 / 7.0 → 7.0.3',
      href: '/en/notes/de-san-a-vsan-sin-cambiar-las-redes/',
      tags: ['vSphere', 'SAN', 'vSAN', 'Cross vCenter vMotion'],
    },
    {
      label: 'MIGRATIONS · MULTI-DATACENTER',
      title: 'Moving customers between platforms',
      body: 'Not everything was building from scratch. A big part of the job was moving things: whole customers between vCenters, data between two arrays and VMs from Azure to VMware.',
      approachLabel: 'WHAT I DID',
      approach:
        'Depending on the case I used Cross vCenter vMotion, replication or a full Veeam backup restored at the destination.',
      outcomeLabel: 'SCALE',
      outcome: 'In total, more than 100 customers onboarded, run or migrated, and around 1,000 virtual machines running 24/7.',
      footer: 'CROSS vCENTER · BETWEEN ARRAYS · AZURE → VMWARE',
      href: '/en/notes/migrar-clientes-de-vsphere-7-a-8-con-veeam/',
      tags: ['Cross vCenter', 'Veeam', 'Azure', 'VMware'],
    },
    {
      label: 'DISASTER RECOVERY · VEEAM 13',
      title: 'Veeam DR, actually tested',
      body: 'Disaster recovery between a customer environment and ours with Veeam CDP: ten VMs from a few GB to 2-3 TB, with a 15-minute RPO for the critical ones, 1 hour for the rest, and a 3-hour RTO.',
      approachLabel: 'WHAT I DID',
      approach:
        "I deployed the Veeam 13 components and proxies, the certificates, and configured the backup jobs, the destination and the recovery VLAN. The customer's environment ran entirely on IP addresses, so I created a DNS zone with its records and moved it to names. In our vCenter the customer had a user that could only see its own folder: no hosts, no networks, nothing else.",
      outcomeLabel: 'THE TEST',
      outcome:
        'A full day of testing: the copies came up on our infrastructure in about an hour, the Fortinet rules were changed and user access was validated. It all worked, and I left a runbook so the customer could recover without depending on us.',
      footer: 'VEEAM 13 · 10 VMS · RPO 15 MIN · RTO 3 H',
      tags: ['Veeam CDP', 'Proxies', 'DNS', 'Permissions', 'DR'],
      href: '/en/notes/un-dr-con-veeam-probado-de-verdad/',
    },
  ],

  // --- Notes ---
  notesEyebrow: 'NOTES',
  notesTitle: 'Things I write down.',
  notesIntro: "Technical notes on things I've built, broken or learned. Written in Spanish.",
  notesAll: 'See all notes',

  // --- 05 Education ---
  trainingEyebrow: 'EDUCATION',
  trainingTitle: 'Education & languages.',
  education: [
    { title: 'Higher Vocational Diploma · Networked IT Systems Administration', institution: 'IES San Clemente', period: '2013 — 2015' },
    { title: 'Higher Vocational Diploma · Telecommunications and IT Systems', institution: 'CIFP Politécnico de Santiago', period: '2015 — 2017' },
  ],
  languages: [
    { title: 'Spanish', level: 'Native' },
    { title: 'Galician', level: 'Native' },
    { title: 'English', level: 'Intermediate · vendor meetings, troubleshooting calls and technical email' },
  ],

  // --- 06 Contact ---
  contactEyebrow: 'CONTACT',
  contactTitle: "Let's talk.",
  contactIntro:
    "If you need a systems engineer for virtualization, storage, backup or hybrid infrastructure, or you'd like to chat about the site or the homelab, drop me a line.",
  emailCta: 'EMAIL ME',
  footer: 'Built, deployed and run by Mateo Couso on his homelab.',
};
