export interface MCQQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: "beginner" | "intermediate" | "advanced"
}

export interface Chapter {
  id: number
  title: string
  shortTitle: string
  description: string
  estimatedTime: string
  icon: string
  overview: string
  keyConcepts: {
    title: string
    description: string
    analogy?: string
  }[]
  definitions: {
    term: string
    definition: string
    examTip?: string
    mcqTrap?: string
  }[]
  comparisonTables: {
    title: string
    headers: string[]
    rows: string[][]
  }[]
  examTraps: string[]
  memoryTricks: {
    concept: string
    mnemonic: string
  }[]
  quickRevision: string[]
  mcqs: MCQQuestion[]
  diagrams: {
    title: string
    code: string
  }[]
}

export const chapters: Chapter[] = [
  {
    id: 1,
    title: "Cloud Computing Paradigms",
    shortTitle: "Paradigms",
    description: "Understanding computing paradigms from HPC to Cloud Computing",
    estimatedTime: "45 min",
    icon: "🌐",
    overview: `Cloud computing didn't appear from nowhere — it evolved from earlier computing paradigms. Think of it as a family tree: HPC → Parallel Computing → Distributed Computing → Cluster Computing → Grid Computing → Cloud Computing.

Each paradigm solved a specific problem:
- **HPC** = Raw computational power for science
- **Parallel Computing** = Many processors working together
- **Distributed Computing** = Many computers acting as one
- **Cluster Computing** = Identical computers in a LAN
- **Grid Computing** = Sharing idle resources across organizations
- **Cloud Computing** = Computing as a utility (like electricity)`,
    keyConcepts: [
      {
        title: "High-Performance Computing (HPC)",
        description: "A pool of interconnected processors with shared memory, storage, and I/O. Used for complex scientific simulations like protein folding and nuclear fusion models.",
        analogy: "Think of it as a super-powered calculator that can solve problems no single computer could handle."
      },
      {
        title: "Parallel Computing",
        description: "Multiple processors working cooperatively to solve a problem. Instructions execute simultaneously on different processors with an overall coordination mechanism.",
        analogy: "Like having 10 chefs cooking different parts of a meal at the same time."
      },
      {
        title: "Serial Computing",
        description: "Runs on a single CPU. Instructions execute one after another sequentially.",
        analogy: "One chef cooking an entire meal step by step."
      },
      {
        title: "Distributed Computing",
        description: "Multiple computers connected by a network acting as one system. Can be homogeneous or heterogeneous. Main advantages: Scalability and Redundancy.",
        analogy: "Multiple kitchens in different locations all working on the same restaurant chain's menu."
      },
      {
        title: "Cluster Computing",
        description: "Set of similar/identical computers connected via dedicated LAN. Uses Message Passing Interface (MPI) for communication. Nodes share common resources like home directories.",
        analogy: "A team of identical robots working together on an assembly line."
      },
      {
        title: "Grid Computing",
        description: "Network of computing resources managed by middleware. Enables sharing of unused computing power across organizations. Increases ROI on computing resources.",
        analogy: "Like Airbnb for computing — sharing unused resources with others."
      },
      {
        title: "Cloud Computing",
        description: "Evolved from grid computing. Delivers computing resources as a utility. Supports both grid and non-grid environments. Dynamic provisioning of IT resources.",
        analogy: "Using electricity — you pay for what you consume without owning the power plant."
      }
    ],
    definitions: [
      {
        term: "HPC",
        definition: "High-Performance Computing: A pool of processors connected with memory, storage, and I/O devices running software across the entire system.",
        examTip: "Remember: HPC = Scientific problems + Supercomputers",
        mcqTrap: "Don't confuse HPC with just 'fast computers' — it's specifically about pooled processors working as one system."
      },
      {
        term: "Parallel Computing",
        definition: "A set of processors working cooperatively to solve a problem, with instructions executing simultaneously on different processors.",
        examTip: "Key distinction: Processors are mostly HOMOGENEOUS",
        mcqTrap: "Parallel ≠ Distributed. Parallel focuses on simultaneous execution, Distributed focuses on network connection."
      },
      {
        term: "Cluster Computing",
        definition: "Similar or identical computers connected via dedicated LAN, working together as a single system using MPI.",
        examTip: "Must remember: Uses MPI + LAN + Similar machines",
        mcqTrap: "Cluster uses DEDICATED network (LAN), not Internet like Grid Computing."
      },
      {
        term: "Grid Computing",
        definition: "Network of computing resources managed by middleware (grid services) that enables sharing of unused computing power.",
        examTip: "Key feature: HETEROGENEOUS computers + Middleware",
        mcqTrap: "Grid is about sharing UNUSED resources, not dedicated resources."
      },
      {
        term: "Message Passing Interface (MPI)",
        definition: "Communication protocol used in cluster computing for inter-node communication.",
        examTip: "MPI = Cluster Computing communication",
        mcqTrap: "MPI is for clusters, not for general cloud communication."
      }
    ],
    comparisonTables: [
      {
        title: "Serial vs Parallel Computing",
        headers: ["Aspect", "Serial Computing", "Parallel Computing"],
        rows: [
          ["CPUs", "Single CPU", "Multiple CPUs"],
          ["Execution", "Sequential (one after another)", "Simultaneous (concurrent)"],
          ["Problem Division", "Series of instructions", "Discrete parts solved concurrently"],
          ["Coordination", "Not needed", "Overall control mechanism required"]
        ]
      },
      {
        title: "Cluster vs Grid Computing",
        headers: ["Aspect", "Cluster Computing", "Grid Computing"],
        rows: [
          ["Machines", "Similar/Identical", "Heterogeneous"],
          ["Network", "Dedicated LAN", "WAN/Internet"],
          ["Communication", "MPI", "Middleware/Grid Services"],
          ["Goal", "Solve larger problems", "Share unused resources"],
          ["Location", "Same location", "Geographically distributed"]
        ]
      },
      {
        title: "Computing Paradigms Evolution",
        headers: ["Paradigm", "Key Feature", "Primary Use"],
        rows: [
          ["HPC", "Pooled processors", "Scientific computing"],
          ["Parallel", "Simultaneous execution", "Large computations"],
          ["Distributed", "Network as one system", "Scalability"],
          ["Cluster", "Identical machines + LAN", "HPC applications"],
          ["Grid", "Resource sharing", "Utilize idle resources"],
          ["Cloud", "Computing as utility", "On-demand services"]
        ]
      }
    ],
    examTraps: [
      "Cluster uses LAN (local), Grid uses WAN (distributed)",
      "MPI is specific to Cluster Computing, not Grid",
      "Grid uses MIDDLEWARE, Cluster uses MPI",
      "Parallel computing has HOMOGENEOUS processors",
      "Distributed computing can be HETEROGENEOUS",
      "Cloud supports BOTH grid and non-grid environments",
      "HPC is a COMMON TERM for many paradigms now, not just supercomputers"
    ],
    memoryTricks: [
      {
        concept: "Cluster vs Grid",
        mnemonic: "Cluster = Close (LAN), Grid = Global (WAN)"
      },
      {
        concept: "Serial vs Parallel",
        mnemonic: "Serial = Single, Parallel = Plenty"
      },
      {
        concept: "Grid Services",
        mnemonic: "Grid = Give Resources I Don't use"
      },
      {
        concept: "Cloud Evolution",
        mnemonic: "HPC → Parallel → Distributed → Cluster → Grid → Cloud (Happy Pandas Dance Carefully, Gaining Clouds)"
      }
    ],
    quickRevision: [
      "HPC = Pool of processors for scientific computing",
      "Parallel = Multiple CPUs, simultaneous execution, HOMOGENEOUS",
      "Serial = Single CPU, sequential execution",
      "Distributed = Multiple computers via network, SCALABLE + REDUNDANT",
      "Cluster = Similar machines + LAN + MPI",
      "Grid = Heterogeneous + WAN + Middleware + Share unused resources",
      "Cloud = Computing as utility, evolved from Grid, supports grid + non-grid"
    ],
    diagrams: [
      {
        title: "Computing Paradigms Evolution",
        code: `graph TD
    A[HPC - High Performance Computing] --> B[Parallel Computing]
    B --> C[Distributed Computing]
    C --> D[Cluster Computing]
    D --> E[Grid Computing]
    E --> F[Cloud Computing]
    
    style A fill:#3b82f6,color:#fff
    style B fill:#6366f1,color:#fff
    style C fill:#8b5cf6,color:#fff
    style D fill:#a855f7,color:#fff
    style E fill:#d946ef,color:#fff
    style F fill:#ec4899,color:#fff`
      },
      {
        title: "Cluster vs Grid Architecture",
        code: `graph TB
    subgraph Cluster["Cluster Computing"]
        direction TB
        C1[Node 1] --- LAN[Dedicated LAN]
        C2[Node 2] --- LAN
        C3[Node 3] --- LAN
        LAN --- MPI[MPI Communication]
    end
    
    subgraph Grid["Grid Computing"]
        direction TB
        G1[Org A Resources] --- MW[Middleware]
        G2[Org B Resources] --- MW
        G3[Org C Resources] --- MW
        MW --- WAN[WAN/Internet]
    end`
      }
    ],
    mcqs: [
      {
        id: "c1-q1",
        question: "What communication protocol is primarily used in cluster computing?",
        options: ["HTTP", "TCP/IP", "MPI (Message Passing Interface)", "REST API"],
        correctAnswer: 2,
        explanation: "Cluster computing uses MPI (Message Passing Interface) for communication between nodes. This is a key distinguishing feature of cluster computing.",
        difficulty: "beginner"
      },
      {
        id: "c1-q2",
        question: "Which type of network does cluster computing use?",
        options: ["WAN", "Internet", "Dedicated LAN", "Wireless"],
        correctAnswer: 2,
        explanation: "Cluster computing uses a dedicated LAN (Local Area Network) to connect similar or identical computers. Grid computing uses WAN/Internet.",
        difficulty: "beginner"
      },
      {
        id: "c1-q3",
        question: "What distinguishes parallel computing processors?",
        options: ["They are always heterogeneous", "They are mostly homogeneous", "They never communicate", "They run different operating systems"],
        correctAnswer: 1,
        explanation: "In parallel computing, processors are mostly HOMOGENEOUS in nature. This is a key exam point that distinguishes it from distributed computing.",
        difficulty: "intermediate"
      },
      {
        id: "c1-q4",
        question: "Grid computing primarily aims to:",
        options: ["Increase hardware costs", "Share unused computing power", "Reduce network connectivity", "Replace all servers"],
        correctAnswer: 1,
        explanation: "Grid computing enables sharing of UNUSED computing power across organizations, increasing ROI on computing resources.",
        difficulty: "beginner"
      },
      {
        id: "c1-q5",
        question: "Which statement about Cloud Computing is TRUE?",
        options: ["It only supports grid environments", "It only supports non-grid environments", "It supports both grid and non-grid environments", "It doesn't support any grid functions"],
        correctAnswer: 2,
        explanation: "Unlike grid computing, cloud can support BOTH grid and non-grid environments. This is a key distinction in the evolution from grid to cloud.",
        difficulty: "intermediate"
      },
      {
        id: "c1-q6",
        question: "What manages resources in Grid Computing?",
        options: ["MPI", "LAN Controller", "Middleware", "Cloud OS"],
        correctAnswer: 2,
        explanation: "Grid computing resources are managed using software called MIDDLEWARE. This middleware enables remote access and usage of resources (grid services).",
        difficulty: "intermediate"
      },
      {
        id: "c1-q7",
        question: "In distributed computing, which characteristic ensures system reliability when one machine fails?",
        options: ["Scalability", "Redundancy (Replication)", "Homogeneity", "Single Point of Control"],
        correctAnswer: 1,
        explanation: "REDUNDANCY (Replication) means multiple machines provide the same services, so if one fails, others continue. This improves reliability and availability.",
        difficulty: "intermediate"
      },
      {
        id: "c1-q8",
        question: "Which computing paradigm is specifically used for protein folding simulations?",
        options: ["Mobile Computing", "HPC (High-Performance Computing)", "Network Computing", "Optical Computing"],
        correctAnswer: 1,
        explanation: "HPC is used for scientific problems including protein folding in molecular biology and nuclear fusion model development.",
        difficulty: "beginner"
      },
      {
        id: "c1-q9",
        question: "What is the KEY difference between cluster and grid computing regarding machine types?",
        options: ["Cluster uses newer machines", "Cluster uses similar/identical machines, Grid uses heterogeneous", "Grid uses identical machines", "There is no difference"],
        correctAnswer: 1,
        explanation: "CLUSTER = Similar/Identical machines, GRID = Heterogeneous machines. This is one of the most common exam questions!",
        difficulty: "advanced"
      },
      {
        id: "c1-q10",
        question: "Cloud computing evolved DIRECTLY from which paradigm?",
        options: ["HPC", "Parallel Computing", "Cluster Computing", "Grid Computing"],
        correctAnswer: 3,
        explanation: "Cloud computing evolved from GRID computing, focusing on computing resources as a utility. It leverages multiple resources to deliver unified services.",
        difficulty: "beginner"
      }
    ]
  },
  {
    id: 2,
    title: "Cloud Computing Fundamentals",
    shortTitle: "Fundamentals",
    description: "Core concepts, characteristics, deployment models, and service models",
    estimatedTime: "60 min",
    icon: "☁️",
    overview: `Cloud computing is about accessing computing resources (servers, storage, apps) over the Internet instead of owning them. Think of it like electricity — you pay for what you use without owning the power plant.

**NIST Definition**: "A model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources."

The 5-4-3 Framework:
- **5** Essential Characteristics
- **4** Deployment Models
- **3** Service Models

Master this framework, and you master cloud fundamentals!`,
    keyConcepts: [
      {
        title: "Cloud Computing Definition (NIST)",
        description: "A model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources.",
        analogy: "Like renting an apartment instead of buying a house — flexible, shared resources, pay for what you use."
      },
      {
        title: "Scalability",
        description: "The ability of a system to INCREASE or DECREASE its capacity to handle growing workloads.",
        analogy: "Adding more lanes to a highway when traffic increases."
      },
      {
        title: "Elasticity",
        description: "The ability of a system to AUTOMATICALLY adjust resources in REAL TIME based on demand.",
        analogy: "A rubber band that stretches and contracts automatically."
      },
      {
        title: "Cost-Efficiency",
        description: "The ability to reduce and optimize IT costs through pay-per-use model.",
        analogy: "Paying only for electricity you use rather than buying the power plant."
      },
      {
        title: "5 Essential Characteristics",
        description: "On-demand self-service, Broad network access, Elastic resource pooling, Rapid elasticity, Measured service",
        analogy: "The 5 pillars that make cloud computing 'cloud computing'."
      }
    ],
    definitions: [
      {
        term: "On-demand Self-Service",
        definition: "Consumers can provision computing resources automatically as needed without requiring human interaction with service providers.",
        examTip: "Key word: AUTOMATIC, NO human interaction",
        mcqTrap: "Self-service doesn't mean free — it means automated provisioning!"
      },
      {
        term: "Broad Network Access",
        definition: "Cloud services are available over the network and accessible via various devices (phones, laptops, PDAs).",
        examTip: "Focus on MULTIPLE DEVICES and NETWORK accessibility",
        mcqTrap: "This is about ACCESS method, not about how broad the service coverage is geographically."
      },
      {
        term: "Elastic Resource Pooling",
        definition: "Resources are pooled to serve multiple customers with dynamic allocation. Users may not know exact resource location.",
        examTip: "Multi-tenant + Dynamic allocation + Location transparency",
        mcqTrap: "Elastic refers to the POOL sharing, not just scaling."
      },
      {
        term: "Rapid Elasticity",
        definition: "Resources can be scaled quickly, automatically or manually, to meet fluctuating demand.",
        examTip: "RAPID + AUTO-SCALING capabilities",
        mcqTrap: "Elasticity ≠ Scalability. Elasticity is AUTOMATIC and RAPID."
      },
      {
        term: "Measured Service",
        definition: "Resource usage is tracked and billed based on actual consumption (storage, bandwidth, compute).",
        examTip: "PAY-PER-USE + Monitoring + Transparency",
        mcqTrap: "Measured doesn't mean restricted — it means tracked for billing."
      },
      {
        term: "Private Cloud",
        definition: "Cloud infrastructure provisioned for EXCLUSIVE use by a SINGLE organization. May be on or off premises.",
        examTip: "EXCLUSIVE + SINGLE organization + High control/security",
        mcqTrap: "Private cloud can exist OFF premises (hosted by third party)!"
      },
      {
        term: "Public Cloud",
        definition: "Cloud infrastructure provisioned for OPEN use by the GENERAL PUBLIC. Exists on provider premises.",
        examTip: "OPEN + EXISTS on provider's premises",
        mcqTrap: "Public doesn't mean less secure — it means shared infrastructure."
      },
      {
        term: "Community Cloud",
        definition: "Cloud infrastructure shared by SEVERAL ORGANIZATIONS with SHARED CONCERNS (mission, security, compliance).",
        examTip: "SHARED community + Common concerns",
        mcqTrap: "Community ≠ Public. Community is specific group, Public is anyone."
      },
      {
        term: "Hybrid Cloud",
        definition: "Composition of TWO OR MORE distinct cloud infrastructures (private, community, public) bound by standardized technology.",
        examTip: "2+ clouds + Bound together + Data portability",
        mcqTrap: "Hybrid isn't just private + public — could be any combination!"
      },
      {
        term: "IaaS (Infrastructure as a Service)",
        definition: "Provides processing, storage, and network resources. Consumer controls OS and deployed applications.",
        examTip: "Consumer controls: OS + Apps. Provider: Hardware",
        mcqTrap: "IaaS gives MOST control to consumer (after own datacenter)."
      },
      {
        term: "PaaS (Platform as a Service)",
        definition: "Allows deployment of consumer-created applications using provider's tools. Consumer controls apps, not infrastructure.",
        examTip: "Development platform + Consumer controls APPS only",
        mcqTrap: "PaaS is for DEVELOPERS to deploy their own apps."
      },
      {
        term: "SaaS (Software as a Service)",
        definition: "Consumer uses provider's applications via web interface. No control over infrastructure, limited configuration.",
        examTip: "Ready-to-use apps + LEAST control",
        mcqTrap: "SaaS users don't manage anything — just USE the software."
      }
    ],
    comparisonTables: [
      {
        title: "Scalability vs Elasticity",
        headers: ["Aspect", "Scalability", "Elasticity"],
        rows: [
          ["Definition", "Ability to increase/decrease capacity", "Automatic real-time adjustment"],
          ["Timing", "Can be planned", "Must be immediate"],
          ["Automation", "May be manual or automatic", "Always automatic"],
          ["Focus", "Capacity handling", "Dynamic adaptation"]
        ]
      },
      {
        title: "Cloud Deployment Models",
        headers: ["Model", "Access", "Control", "Use Case"],
        rows: [
          ["Private", "Single organization", "Highest", "Sensitive data, compliance"],
          ["Public", "General public", "Lowest", "Cost-effective scaling"],
          ["Community", "Shared group", "Shared", "Industry-specific compliance"],
          ["Hybrid", "Mixed", "Variable", "Flexibility, cloud bursting"]
        ]
      },
      {
        title: "Service Models: Control Spectrum",
        headers: ["Model", "Consumer Controls", "Provider Manages", "Example"],
        rows: [
          ["IaaS", "OS, Apps, Data", "Hardware, Network, Storage", "AWS EC2"],
          ["PaaS", "Applications, Data", "OS, Middleware, Runtime", "Google App Engine"],
          ["SaaS", "User data only", "Everything else", "Gmail, Office 365"]
        ]
      },
      {
        title: "Cloud Evolution Versions",
        headers: ["Version", "Focus", "Key Benefit", "Technologies"],
        rows: [
          ["Cloud 1.0", "Virtualization", "Resource utilization", "VMware, Xen, KVM"],
          ["Cloud 2.0", "Automation", "Scalability", "OpenStack, AWS"],
          ["Cloud 3.0", "Cloud-native apps", "Agility", "Docker, Cloud Foundry"]
        ]
      }
    ],
    examTraps: [
      "Elasticity is AUTOMATIC, Scalability can be manual",
      "Private cloud CAN exist OFF-premises (hosted externally)",
      "Hybrid = ANY 2+ clouds combined, not just public + private",
      "Community cloud is for organizations with SHARED CONCERNS, not just any community",
      "SaaS gives LEAST control, IaaS gives MOST control",
      "PaaS is for DEVELOPERS, SaaS is for END USERS",
      "On-demand means NO human interaction required",
      "Resource pooling includes LOCATION TRANSPARENCY (user doesn't know where resources are)",
      "Public cloud exists ON PROVIDER premises only"
    ],
    memoryTricks: [
      {
        concept: "5 Essential Characteristics",
        mnemonic: "OBERM: On-demand, Broad access, Elastic pooling, Rapid elasticity, Measured service"
      },
      {
        concept: "Service Models Control",
        mnemonic: "SaaS = Sit back (least control), IaaS = I control (most control), PaaS = Platform for me to code"
      },
      {
        concept: "Deployment Models",
        mnemonic: "PPCH: Private (Protected), Public (People), Community (Colleagues), Hybrid (Half-Half)"
      },
      {
        concept: "Scalability vs Elasticity",
        mnemonic: "Scalability = Stairs (plan to climb), Elasticity = Elevator (automatic)"
      }
    ],
    quickRevision: [
      "NIST: Ubiquitous, convenient, on-demand, shared pool, configurable resources",
      "5 Characteristics: On-demand, Broad access, Resource pooling, Rapid elasticity, Measured service",
      "4 Deployment: Private (exclusive), Public (open), Community (shared concerns), Hybrid (2+ combined)",
      "3 Service: IaaS (infra, most control), PaaS (platform, devs), SaaS (software, least control)",
      "Scalability = capacity change, Elasticity = automatic adjustment",
      "Cloud 1.0 = VMs, 2.0 = Automation, 3.0 = Cloud-native/DevOps"
    ],
    diagrams: [
      {
        title: "5-4-3 Cloud Framework",
        code: `graph TB
    subgraph Characteristics["5 Essential Characteristics"]
        C1[On-demand Self-Service]
        C2[Broad Network Access]
        C3[Resource Pooling]
        C4[Rapid Elasticity]
        C5[Measured Service]
    end
    
    subgraph Deployment["4 Deployment Models"]
        D1[Private Cloud]
        D2[Public Cloud]
        D3[Community Cloud]
        D4[Hybrid Cloud]
    end
    
    subgraph Service["3 Service Models"]
        S1[IaaS]
        S2[PaaS]
        S3[SaaS]
    end
    
    Characteristics --> Deployment
    Deployment --> Service`
      },
      {
        title: "Service Models Control Hierarchy",
        code: `graph TB
    subgraph SaaS["SaaS - Software as a Service"]
        SA[User Data/Config Only]
    end
    
    subgraph PaaS["PaaS - Platform as a Service"]
        PA[Applications]
        PB[Data]
    end
    
    subgraph IaaS["IaaS - Infrastructure as a Service"]
        IA[Operating System]
        IB[Applications]
        IC[Data]
    end
    
    subgraph Provider["Provider Manages"]
        PR1[Hardware]
        PR2[Network]
        PR3[Storage]
        PR4[Virtualization]
    end
    
    SaaS --> PaaS
    PaaS --> IaaS
    IaaS --> Provider`
      }
    ],
    mcqs: [
      {
        id: "c2-q1",
        question: "According to NIST, cloud computing provides access to:",
        options: ["Unlimited resources", "Dedicated hardware", "Shared pool of configurable resources", "Free software"],
        correctAnswer: 2,
        explanation: "NIST definition specifically mentions 'shared pool of configurable computing resources' - key terms for exams!",
        difficulty: "beginner"
      },
      {
        id: "c2-q2",
        question: "Which characteristic allows resources to scale automatically based on demand?",
        options: ["Measured Service", "Broad Network Access", "Rapid Elasticity", "On-demand Self-Service"],
        correctAnswer: 2,
        explanation: "Rapid Elasticity allows resources to be scaled quickly, automatically or manually, to meet fluctuating demand.",
        difficulty: "beginner"
      },
      {
        id: "c2-q3",
        question: "A private cloud can exist:",
        options: ["Only on organization premises", "Only on provider premises", "On or off premises", "Only in the public cloud"],
        correctAnswer: 2,
        explanation: "Private cloud 'may exist on OR off premises' - this is a common exam trap! It can be hosted by a third party.",
        difficulty: "intermediate"
      },
      {
        id: "c2-q4",
        question: "Which deployment model is shared by several organizations with common concerns?",
        options: ["Public Cloud", "Private Cloud", "Community Cloud", "Hybrid Cloud"],
        correctAnswer: 2,
        explanation: "Community Cloud is shared by organizations with SHARED CONCERNS (mission, security, policy, compliance).",
        difficulty: "beginner"
      },
      {
        id: "c2-q5",
        question: "In which service model does the consumer have MOST control?",
        options: ["SaaS", "PaaS", "IaaS", "BPaaS"],
        correctAnswer: 2,
        explanation: "IaaS provides most control - consumer manages OS and applications. SaaS provides least control.",
        difficulty: "beginner"
      },
      {
        id: "c2-q6",
        question: "What is the KEY difference between Scalability and Elasticity?",
        options: ["Scalability is free, Elasticity costs money", "Elasticity is automatic and rapid, Scalability can be manual", "They are exactly the same", "Elasticity only works in private cloud"],
        correctAnswer: 1,
        explanation: "ELASTICITY = automatic, real-time adjustment. SCALABILITY = ability to change capacity (can be manual or planned).",
        difficulty: "advanced"
      },
      {
        id: "c2-q7",
        question: "Which cloud evolution version introduced Docker and cloud-native applications?",
        options: ["Cloud 1.0", "Cloud 2.0", "Cloud 3.0", "Cloud 4.0"],
        correctAnswer: 2,
        explanation: "Cloud 3.0 focuses on cloud-native applications, agile development, and technologies like Docker and Cloud Foundry.",
        difficulty: "intermediate"
      },
      {
        id: "c2-q8",
        question: "'Measured Service' in cloud computing means:",
        options: ["Services have a size limit", "Services are tracked and billed per usage", "Services are measured for quality", "Services have time limits"],
        correctAnswer: 1,
        explanation: "Measured Service means resource usage is TRACKED and BILLED based on actual consumption (pay-per-use).",
        difficulty: "beginner"
      },
      {
        id: "c2-q9",
        question: "A Hybrid Cloud MUST combine:",
        options: ["Only public and private clouds", "Only private and community clouds", "Two or more distinct cloud infrastructures", "At least three different clouds"],
        correctAnswer: 2,
        explanation: "Hybrid Cloud is a composition of TWO OR MORE distinct cloud infrastructures - could be any combination!",
        difficulty: "advanced"
      },
      {
        id: "c2-q10",
        question: "Google App Engine is an example of:",
        options: ["IaaS", "PaaS", "SaaS", "Private Cloud"],
        correctAnswer: 1,
        explanation: "Google App Engine is PaaS - it provides a platform for deploying applications using provider's tools.",
        difficulty: "beginner"
      },
      {
        id: "c2-q11",
        question: "Which characteristic ensures users don't know the exact location of resources?",
        options: ["Measured Service", "Resource Pooling", "Rapid Elasticity", "On-demand Self-Service"],
        correctAnswer: 1,
        explanation: "Resource Pooling includes LOCATION TRANSPARENCY - users may not know or control exact resource location.",
        difficulty: "intermediate"
      },
      {
        id: "c2-q12",
        question: "BPaaS combines which service models?",
        options: ["Only SaaS", "Only IaaS", "SaaS + PaaS + IaaS", "Only PaaS"],
        correctAnswer: 2,
        explanation: "BPaaS (Business Process as a Service) combines SaaS + PaaS + IaaS to deliver complete business processes.",
        difficulty: "intermediate"
      }
    ]
  },
  {
    id: 3,
    title: "Cloud Architecture & Management",
    shortTitle: "Architecture",
    description: "Four-layer architecture, cloud anatomy, and management principles",
    estimatedTime: "55 min",
    icon: "🏗️",
    overview: `Cloud architecture is like a building blueprint — it shows how everything connects and works together. Understanding the FOUR LAYERS is crucial for exams.

**Four-Layer Architecture** (Bottom to Top):
1. **User/Client Layer** → Entry point (thin/thick clients)
2. **Network Layer** → Connectivity (Internet/LAN)
3. **Cloud Management Layer** → Software that manages resources
4. **Hardware Resource Layer** → Physical data centers

**Key Exam Point**: Network Layer is NOT covered under SLA. Hardware Layer MOST impacts SLA.

**Cloud Anatomy** (Physical to Application):
Physical Hardware → Virtualization → Infrastructure → Platform → Application`,
    keyConcepts: [
      {
        title: "Four-Layer Cloud Architecture",
        description: "User/Client Layer → Network Layer → Cloud Management Layer → Hardware Resource Layer",
        analogy: "Like a building: Foundation (Hardware), Utilities (Network), Management Office (Cloud Management), Apartments (Users)"
      },
      {
        title: "User/Client Layer",
        description: "Entry point to the cloud. Includes thin clients (low processing, dependent) and thick clients (adequate processing, independent).",
        analogy: "The front door of the cloud building."
      },
      {
        title: "Network Layer",
        description: "Connects users to cloud. Uses Internet (public cloud) or LAN (private cloud). NOT covered under SLA.",
        analogy: "The roads connecting you to the cloud building."
      },
      {
        title: "Cloud Management Layer",
        description: "Software layer that interfaces between data center and users. Handles provisioning, scheduling, optimization. Governed by SLAs.",
        analogy: "The building management office that controls everything."
      },
      {
        title: "Hardware Resource Layer",
        description: "Physical infrastructure and data centers. MOST strongly impacts SLAs. Fast provisioning required.",
        analogy: "The physical building foundation and structure."
      },
      {
        title: "SLA (Service Level Agreement)",
        description: "Contract defining QoS expectations, performance guarantees, and penalties for violations.",
        analogy: "The rental agreement for your cloud apartment."
      },
      {
        title: "Cloud Anatomy",
        description: "Five components: Physical Hardware → Virtualization → Infrastructure → Platform → Application",
        analogy: "The internal organs of the cloud body."
      }
    ],
    definitions: [
      {
        term: "Thin Client",
        definition: "Device with low processing capability that depends on external system for processing.",
        examTip: "Thin = Less power, MORE dependent",
        mcqTrap: "Thin client ≠ physically thin device. It's about processing capability."
      },
      {
        term: "Thick Client",
        definition: "Device with adequate processing capability that can operate independently.",
        examTip: "Thick = More power, LESS dependent",
        mcqTrap: "Thick client can still access cloud, it just doesn't NEED to for basic operations."
      },
      {
        term: "Service Level Agreement (SLA)",
        definition: "Contract between provider and consumer defining QoS expectations, guarantees, and penalties.",
        examTip: "SLA = Expectations + Guarantees + Penalties",
        mcqTrap: "Network layer is NOT covered under SLA!"
      },
      {
        term: "QoS (Quality of Service)",
        definition: "Factors defining the performance level of cloud services.",
        examTip: "Cloud management ensures QoS is maintained",
        mcqTrap: "QoS is measured, but SLA defines the expectations."
      },
      {
        term: "Resource Provisioning",
        definition: "Process of allocating computing resources to users as needed.",
        examTip: "Part of Cloud Management Layer responsibilities",
        mcqTrap: "Provisioning happens at Management Layer, but uses Hardware Layer."
      },
      {
        term: "Server Consolidation",
        definition: "Reducing number of physical servers to minimize energy usage and improve efficiency.",
        examTip: "Goal: Less servers, same functionality",
        mcqTrap: "Consolidation doesn't mean fewer services, just fewer physical servers."
      },
      {
        term: "Cloud Anatomy",
        definition: "Internal structural view of cloud: Physical Hardware → Virtualization → Infrastructure → Platform → Application",
        examTip: "Anatomy = Structure, Architecture = Structure + Dependencies",
        mcqTrap: "Anatomy is PART of architecture, not separate from it."
      },
      {
        term: "Multitenancy",
        definition: "Multiple users share same application with logical isolation. Changes in one don't affect others.",
        examTip: "Logical independence ≠ Physical independence",
        mcqTrap: "Multitenant doesn't mean less secure — isolation is guaranteed."
      }
    ],
    comparisonTables: [
      {
        title: "Four-Layer Cloud Architecture",
        headers: ["Layer", "Function", "SLA Coverage", "Key Components"],
        rows: [
          ["User/Client", "Entry point", "No", "Thin/Thick clients, Mobile devices"],
          ["Network", "Connectivity", "No", "Internet (Public), LAN (Private)"],
          ["Management", "Resource control", "Yes", "Provisioning, Scheduling, Optimization"],
          ["Hardware", "Physical infra", "Yes (Most impact)", "Data centers, Servers, Storage"]
        ]
      },
      {
        title: "Thin vs Thick Clients",
        headers: ["Aspect", "Thin Client", "Thick Client"],
        rows: [
          ["Processing", "Low capability", "Adequate capability"],
          ["Dependency", "Depends on external system", "Can operate independently"],
          ["Example", "Chromebook (cloud-dependent)", "Laptop with local apps"]
        ]
      },
      {
        title: "Architecture vs Anatomy",
        headers: ["Aspect", "Architecture", "Anatomy"],
        rows: [
          ["Focus", "Hierarchical + Dependencies", "Internal structure only"],
          ["Describes", "How it works together", "What components exist"],
          ["Includes", "Relationships between parts", "Building blocks"]
        ]
      },
      {
        title: "Cloud Application Features",
        headers: ["Feature", "Description", "Exam Keyword"],
        rows: [
          ["Multitenancy", "Multiple users, logical isolation", "Shared but isolated"],
          ["Elasticity", "Automatic resource adjustment", "Dynamic provisioning"],
          ["Heterogeneous Platform", "Supports diverse applications", "Flexible deployment"],
          ["Quantitative Measurement", "Usage-based billing", "Pay-per-use"],
          ["On-demand Service", "Available when needed", "No time restrictions"]
        ]
      }
    ],
    examTraps: [
      "Network Layer is NOT covered under SLA",
      "Hardware Layer MOST strongly impacts SLA",
      "User's home Internet issues = NOT provider's SLA responsibility",
      "Architecture includes dependencies, Anatomy describes structure only",
      "Thin client = low processing, Thick client = adequate processing",
      "Cloud Management Layer handles provisioning, not Hardware Layer",
      "SLA violations in Management/Hardware layers = Provider pays penalties",
      "Multitenancy = Logical independence, not physical independence",
      "Load fluctuation can be predictable OR unpredictable"
    ],
    memoryTricks: [
      {
        concept: "Four Layers Order",
        mnemonic: "U-N-M-H: Users Navigate to Managed Hardware"
      },
      {
        concept: "SLA Coverage",
        mnemonic: "SLA covers M-H (Management-Hardware), NOT U-N (User-Network)"
      },
      {
        concept: "Cloud Anatomy",
        mnemonic: "PHVIPA: Physical → Hypervisor/Virtualization → Infrastructure → Platform → Application"
      },
      {
        concept: "Thin vs Thick",
        mnemonic: "Thin = Think externally (depends on others), Thick = Think independently"
      }
    ],
    quickRevision: [
      "4 Layers: User/Client → Network → Management → Hardware",
      "SLA covers: Management + Hardware layers only",
      "Hardware layer has MOST SLA impact",
      "Network NOT covered by SLA (user's ISP problem)",
      "Anatomy: Hardware → Virtualization → Infrastructure → Platform → Application",
      "Thin client = dependent, Thick client = independent",
      "Multitenancy = shared app, logical isolation",
      "Cloud management handles: Provisioning, Scheduling, Optimization"
    ],
    diagrams: [
      {
        title: "Four-Layer Cloud Architecture",
        code: `graph TB
    subgraph User["Layer 1: User/Client Layer"]
        U1[Thin Clients]
        U2[Thick Clients]
        U3[Mobile Devices]
    end
    
    subgraph Network["Layer 2: Network Layer"]
        N1[Internet - Public Cloud]
        N2[LAN - Private Cloud]
    end
    
    subgraph Management["Layer 3: Cloud Management Layer"]
        M1[Resource Provisioning]
        M2[Scheduling]
        M3[Optimization]
        M4[Monitoring]
    end
    
    subgraph Hardware["Layer 4: Hardware Resource Layer"]
        H1[Data Centers]
        H2[Servers]
        H3[Storage]
    end
    
    User --> Network
    Network --> Management
    Management --> Hardware
    
    style Management fill:#22c55e,color:#fff
    style Hardware fill:#22c55e,color:#fff`
      },
      {
        title: "Cloud Anatomy Stack",
        code: `graph TB
    A[Application Layer - SaaS] --> P[Platform Layer - PaaS]
    P --> I[Infrastructure Layer - IaaS]
    I --> V[Virtualization Layer]
    V --> H[Physical Hardware Layer]
    
    style A fill:#ec4899,color:#fff
    style P fill:#a855f7,color:#fff
    style I fill:#6366f1,color:#fff
    style V fill:#3b82f6,color:#fff
    style H fill:#0ea5e9,color:#fff`
      }
    ],
    mcqs: [
      {
        id: "c3-q1",
        question: "Which layer is NOT covered under SLA?",
        options: ["Hardware Resource Layer", "Cloud Management Layer", "Network Layer", "All layers are covered"],
        correctAnswer: 2,
        explanation: "Network Layer is NOT covered under SLA. The user's internet connection is their own responsibility.",
        difficulty: "intermediate"
      },
      {
        id: "c3-q2",
        question: "Which layer MOST strongly impacts SLA?",
        options: ["User/Client Layer", "Network Layer", "Cloud Management Layer", "Hardware Resource Layer"],
        correctAnswer: 3,
        explanation: "Hardware Resource Layer most strongly impacts SLAs because it's the physical foundation of all services.",
        difficulty: "intermediate"
      },
      {
        id: "c3-q3",
        question: "A user cannot access cloud services due to slow home Internet. Who is responsible?",
        options: ["Cloud provider", "Hardware vendor", "User/ISP", "Cloud management software"],
        correctAnswer: 2,
        explanation: "Network Layer issues (user's Internet) are NOT covered by SLA. The user/ISP is responsible.",
        difficulty: "beginner"
      },
      {
        id: "c3-q4",
        question: "What type of client depends on external systems for processing?",
        options: ["Thick client", "Thin client", "Mobile client", "Web client"],
        correctAnswer: 1,
        explanation: "Thin clients have low processing capability and DEPEND on external systems.",
        difficulty: "beginner"
      },
      {
        id: "c3-q5",
        question: "Cloud Anatomy differs from Cloud Architecture in that Anatomy:",
        options: ["Includes dependencies", "Is more detailed", "Describes structure only without dependencies", "Is older terminology"],
        correctAnswer: 2,
        explanation: "Anatomy = Structure only. Architecture = Structure + Dependencies + Relationships.",
        difficulty: "intermediate"
      },
      {
        id: "c3-q6",
        question: "If auto-scaling fails during peak demand, which layer is responsible?",
        options: ["User/Client Layer", "Network Layer", "Cloud Management Layer", "Hardware Resource Layer"],
        correctAnswer: 2,
        explanation: "Auto-scaling and resource provisioning are handled by the Cloud Management Layer.",
        difficulty: "intermediate"
      },
      {
        id: "c3-q7",
        question: "Multitenancy in cloud applications means:",
        options: ["Multiple physical servers", "Multiple users share app with logical isolation", "Multiple data centers", "Multiple network connections"],
        correctAnswer: 1,
        explanation: "Multitenancy = Multiple users share same application with LOGICAL isolation guaranteed.",
        difficulty: "beginner"
      },
      {
        id: "c3-q8",
        question: "99.9% availability allows approximately how much downtime per month?",
        options: ["43 minutes", "4.3 hours", "43 hours", "4.3 minutes"],
        correctAnswer: 0,
        explanation: "99.9% availability = 0.1% downtime = ~43 minutes per month. 3 hours would exceed this.",
        difficulty: "advanced"
      },
      {
        id: "c3-q9",
        question: "Server consolidation aims to:",
        options: ["Add more servers", "Reduce number of physical servers", "Increase power consumption", "Separate services"],
        correctAnswer: 1,
        explanation: "Server consolidation REDUCES number of physical servers to minimize energy and improve efficiency.",
        difficulty: "beginner"
      },
      {
        id: "c3-q10",
        question: "In the cloud anatomy, which layer provides compute, storage, and networking?",
        options: ["Virtualization Layer", "Infrastructure Layer", "Platform Layer", "Application Layer"],
        correctAnswer: 1,
        explanation: "Infrastructure Layer provides computational resources: compute, storage, networking (corresponds to IaaS).",
        difficulty: "intermediate"
      }
    ]
  },
  {
    id: 4,
    title: "Virtualization in the Cloud",
    shortTitle: "Virtualization",
    description: "Virtual machines, hypervisors, and virtualization techniques",
    estimatedTime: "50 min",
    icon: "💻",
    overview: `Virtualization is the CORE enabling technology of cloud computing. It creates logical resources from physical hardware.

**What is a VM?** A virtual machine is a simulated computer running inside a physical computer. It's "walled off" from the host.

**What is a Hypervisor?** Software that allows multiple VMs to run on one physical machine. Also called VMM (Virtual Machine Monitor/Manager).

**Two Types of Hypervisors:**
- **Type 1 (Bare Metal)**: Runs directly on hardware (Xen, ESXi, Hyper-V, KVM)
- **Type 2 (Hosted)**: Runs inside an OS (VirtualBox, VMware Workstation)

**4 Key Characteristics:**
1. Partitioned (divided resources)
2. Isolated (VMs don't affect each other)
3. Encapsulated (portable as files)
4. Independent (manage each VM separately)`,
    keyConcepts: [
      {
        title: "Virtual Machine (VM)",
        description: "A simulated computer that is 'walled off' from the physical computer. Useful for testing applications and creating workload instances.",
        analogy: "Like an apartment in a building — separate living space but sharing the building infrastructure."
      },
      {
        title: "Hypervisor (VMM)",
        description: "Software layer that allows multiple operating systems to run on one physical machine. Allocates resources to virtual machines.",
        analogy: "The building manager who assigns apartments and manages shared utilities."
      },
      {
        title: "Type 1 Hypervisor (Bare Metal)",
        description: "Runs DIRECTLY on hardware. Optimized, lightweight kernel. Examples: Xen, ESXi, Hyper-V, KVM.",
        analogy: "A building manager who lives in the basement and directly controls everything."
      },
      {
        title: "Type 2 Hypervisor (Hosted)",
        description: "Runs INSIDE another operating system. Guest OS runs in third level. Examples: VirtualBox, VMware Workstation.",
        analogy: "A property management company that operates through the main office (host OS)."
      },
      {
        title: "Partitioning",
        description: "Dividing physical resources into multiple independent VMs. Each VM gets its own portion of CPU, memory, etc.",
        analogy: "Dividing a large room into smaller offices."
      },
      {
        title: "Isolation",
        description: "VMs are separated so failures in one don't affect others. Each VM has its own secure environment.",
        analogy: "Apartments with thick walls — your neighbor's problems don't affect you."
      },
      {
        title: "Encapsulation",
        description: "VM information stored in portable files (.vmdk, .vdi). Can be moved, copied, and restored easily.",
        analogy: "Packing your entire apartment into a moving box."
      },
      {
        title: "Independence",
        description: "Each VM operates independently. Can be configured, updated, or rebooted without affecting others.",
        analogy: "Each apartment has its own thermostat and can be renovated independently."
      }
    ],
    definitions: [
      {
        term: "Guest OS",
        definition: "Operating system running INSIDE a virtual machine.",
        examTip: "Guest = Inside VM, Host = Physical machine",
        mcqTrap: "Guest OS doesn't know it's virtualized in Type 2 hypervisors."
      },
      {
        term: "Host Machine",
        definition: "The physical machine on which virtualization runs.",
        examTip: "Host = Physical hardware",
        mcqTrap: "Host machine hosts the hypervisor, not the VMs directly."
      },
      {
        term: "Type 1 Hypervisor",
        definition: "Also called 'bare metal' hypervisor. Runs directly on hardware platform without underlying OS.",
        examTip: "Type 1 = Direct hardware, examples: Xen, ESXi, Hyper-V, KVM",
        mcqTrap: "KVM turns Linux into hypervisor, still considered Type 1!"
      },
      {
        term: "Type 2 Hypervisor",
        definition: "Also called 'hosted' hypervisor. Runs inside another operating system.",
        examTip: "Type 2 = Runs on OS, examples: VirtualBox, VMware Workstation",
        mcqTrap: "Guest OS in Type 2 doesn't need modification (not aware it's virtualized)."
      },
      {
        term: "Full Virtualization",
        definition: "Complete emulation of physical machine. Guest OS runs unmodified. Uses binary translation.",
        examTip: "Full = Unmodified guest OS, Binary translation",
        mcqTrap: "Full virtualization consumes MORE resources than paravirtualization."
      },
      {
        term: "Paravirtualization",
        definition: "Requires MODIFIED guest OS kernel. Uses hypercalls instead of privileged instructions. Better performance.",
        examTip: "Para = Modified kernel, Hypercalls",
        mcqTrap: "Limited to open-source OS because kernel modification needed."
      },
      {
        term: "Hypercall",
        definition: "Direct call from modified guest OS to hypervisor, replacing non-virtualizable instructions.",
        examTip: "Hypercalls are used in PARAVIRTUALIZATION",
        mcqTrap: "Hypercalls ≠ syscalls. They're specific to virtualization."
      },
      {
        term: "Snapshot",
        definition: "Saved state of a VM at a specific point in time. Can be restored later.",
        examTip: "Part of ENCAPSULATION characteristic",
        mcqTrap: "Snapshot includes state, not just files."
      }
    ],
    comparisonTables: [
      {
        title: "Type 1 vs Type 2 Hypervisors",
        headers: ["Aspect", "Type 1 (Bare Metal)", "Type 2 (Hosted)"],
        rows: [
          ["Runs on", "Directly on hardware", "Inside host OS"],
          ["Performance", "Better (optimized)", "More overhead"],
          ["Examples", "Xen, ESXi, Hyper-V, KVM", "VirtualBox, VMware Workstation"],
          ["Use case", "Enterprise/Data centers", "Development/Testing"],
          ["Guest OS aware?", "Depends on technique", "No modification needed"]
        ]
      },
      {
        title: "Full Virtualization vs Paravirtualization",
        headers: ["Aspect", "Full Virtualization", "Paravirtualization"],
        rows: [
          ["Guest OS", "Unmodified", "Modified kernel"],
          ["Performance", "Good but more overhead", "Better performance"],
          ["Method", "Binary translation", "Hypercalls"],
          ["Compatibility", "Any OS", "Open-source OS only"],
          ["Examples", "VMware Workstation, VirtualBox", "Xen, Hyper-V"]
        ]
      },
      {
        title: "4 Virtualization Characteristics",
        headers: ["Characteristic", "Description", "Benefit"],
        rows: [
          ["Partitioned", "Resources divided into VMs", "Multiple systems on one hardware"],
          ["Isolated", "VMs don't affect each other", "Security, fault tolerance"],
          ["Encapsulated", "VMs stored as portable files", "Easy backup, migration"],
          ["Independent", "Each VM managed separately", "Flexibility, no interference"]
        ]
      }
    ],
    examTraps: [
      "Type 1 runs on HARDWARE, Type 2 runs on OS",
      "KVM is considered Type 1 even though it uses Linux kernel",
      "Full virtualization = Unmodified OS, Paravirtualization = Modified kernel",
      "Paravirtualization uses HYPERCALLS, not syscalls",
      "Paravirtualization is LIMITED to open-source OS",
      "Full virtualization has MORE resource consumption",
      "Isolation means failure in one VM doesn't affect others",
      "Encapsulation enables PORTABILITY (move VMs as files)",
      "Guest OS in Type 2 doesn't know it's virtualized"
    ],
    memoryTricks: [
      {
        concept: "Type 1 vs Type 2",
        mnemonic: "Type 1 = First on hardware (bare metal), Type 2 = Second layer (on OS)"
      },
      {
        concept: "Hypervisor Types Examples",
        mnemonic: "Type 1: XEKH (Xen, ESXi, KVM, Hyper-V), Type 2: VV (VirtualBox, VMware Workstation)"
      },
      {
        concept: "Full vs Para",
        mnemonic: "Full = Full OS (unchanged), Para = Partial OS (modified)"
      },
      {
        concept: "4 Characteristics",
        mnemonic: "PIEI: Partitioned, Isolated, Encapsulated, Independent"
      }
    ],
    quickRevision: [
      "VM = Simulated computer 'walled off' from physical hardware",
      "Hypervisor/VMM = Software allowing multiple VMs on one machine",
      "Type 1 (Bare Metal) = Direct hardware (Xen, ESXi, KVM, Hyper-V)",
      "Type 2 (Hosted) = On OS (VirtualBox, VMware Workstation)",
      "Full Virtualization = Unmodified OS + Binary translation",
      "Paravirtualization = Modified kernel + Hypercalls",
      "4 Characteristics: Partitioned, Isolated, Encapsulated, Independent",
      "Isolation = VM failures don't affect other VMs",
      "Encapsulation = VMs as portable files (.vmdk, .vdi)"
    ],
    diagrams: [
      {
        title: "Type 1 vs Type 2 Hypervisor",
        code: `graph TB
    subgraph Type1["Type 1 - Bare Metal"]
        H1[Hardware]
        HV1[Hypervisor]
        VM1A[VM 1]
        VM1B[VM 2]
        VM1C[VM 3]
        
        H1 --> HV1
        HV1 --> VM1A
        HV1 --> VM1B
        HV1 --> VM1C
    end
    
    subgraph Type2["Type 2 - Hosted"]
        H2[Hardware]
        OS2[Host OS]
        HV2[Hypervisor]
        VM2A[VM 1]
        VM2B[VM 2]
        
        H2 --> OS2
        OS2 --> HV2
        HV2 --> VM2A
        HV2 --> VM2B
    end`
      },
      {
        title: "Virtualization Characteristics",
        code: `graph TB
    V[Virtualization] --> P[Partitioned]
    V --> I[Isolated]
    V --> E[Encapsulated]
    V --> In[Independent]
    
    P --> P1[Divide resources into VMs]
    I --> I1[Failures don't spread]
    E --> E1[VMs as portable files]
    In --> In1[Manage each VM separately]
    
    style V fill:#3b82f6,color:#fff
    style P fill:#22c55e,color:#fff
    style I fill:#f59e0b,color:#fff
    style E fill:#ec4899,color:#fff
    style In fill:#8b5cf6,color:#fff`
      }
    ],
    mcqs: [
      {
        id: "c4-q1",
        question: "Type 1 hypervisor runs:",
        options: ["Inside host OS", "Directly on hardware", "In the cloud", "As a container"],
        correctAnswer: 1,
        explanation: "Type 1 (bare metal) hypervisor runs DIRECTLY on hardware platform, without an underlying OS.",
        difficulty: "beginner"
      },
      {
        id: "c4-q2",
        question: "Which is an example of Type 2 hypervisor?",
        options: ["Xen", "ESXi", "VirtualBox", "KVM"],
        correctAnswer: 2,
        explanation: "VirtualBox is Type 2 (hosted). Xen, ESXi, and KVM are all Type 1 (bare metal).",
        difficulty: "beginner"
      },
      {
        id: "c4-q3",
        question: "Paravirtualization requires:",
        options: ["Unmodified guest OS", "Modified guest OS kernel", "No hypervisor", "Special hardware"],
        correctAnswer: 1,
        explanation: "Paravirtualization requires MODIFIED guest OS kernel to use hypercalls instead of privileged instructions.",
        difficulty: "intermediate"
      },
      {
        id: "c4-q4",
        question: "KVM is considered which type of hypervisor?",
        options: ["Type 2", "Type 1", "Type 3", "No type"],
        correctAnswer: 1,
        explanation: "KVM transforms Linux kernel into a hypervisor and is considered Type 1, even though it uses Linux.",
        difficulty: "intermediate"
      },
      {
        id: "c4-q5",
        question: "Which virtualization technique uses binary translation?",
        options: ["Paravirtualization", "Full Virtualization", "Container virtualization", "Network virtualization"],
        correctAnswer: 1,
        explanation: "Full Virtualization uses binary translation to translate privileged instructions.",
        difficulty: "intermediate"
      },
      {
        id: "c4-q6",
        question: "What are hypercalls used in?",
        options: ["Full Virtualization", "Paravirtualization", "Container runtime", "Hardware emulation"],
        correctAnswer: 1,
        explanation: "Hypercalls are used in PARAVIRTUALIZATION - they're direct calls from modified guest OS to hypervisor.",
        difficulty: "advanced"
      },
      {
        id: "c4-q7",
        question: "The characteristic that allows VM to be stored as portable files is:",
        options: ["Partitioning", "Isolation", "Encapsulation", "Independence"],
        correctAnswer: 2,
        explanation: "ENCAPSULATION allows all VM information to be stored in portable files (.vmdk, .vdi).",
        difficulty: "beginner"
      },
      {
        id: "c4-q8",
        question: "If a VM is infected with malware, what happens to other VMs?",
        options: ["All VMs get infected", "Other VMs are protected due to isolation", "Host OS crashes", "Hypervisor fails"],
        correctAnswer: 1,
        explanation: "ISOLATION means VMs are separated. Failure or infection in one doesn't affect others.",
        difficulty: "beginner"
      },
      {
        id: "c4-q9",
        question: "Paravirtualization is limited to:",
        options: ["Windows only", "Open-source OS only", "Mac OS only", "Any OS"],
        correctAnswer: 1,
        explanation: "Paravirtualization requires kernel modification, so it's limited to OPEN-SOURCE OS.",
        difficulty: "intermediate"
      },
      {
        id: "c4-q10",
        question: "Which hypervisor type has better performance?",
        options: ["Type 2 (Hosted)", "Type 1 (Bare Metal)", "Both are equal", "Depends on VM count"],
        correctAnswer: 1,
        explanation: "Type 1 has better performance because it runs directly on hardware without OS overhead.",
        difficulty: "beginner"
      }
    ]
  },
  {
    id: 5,
    title: "Cloud Architecture & Typology",
    shortTitle: "Typology",
    description: "Client-server architectures, SOA, and deployment phases",
    estimatedTime: "45 min",
    icon: "🔧",
    overview: `This chapter covers how cloud systems are designed and structured.

**Two-Tier Architecture**: Client ↔ Server (direct connection)
- Simple but limited scalability
- Tight coupling between client and server

**Three-Tier Architecture**: Client ↔ Application ↔ Database
1. **Presentation Layer** (Client) - User interface
2. **Application Layer** (Business Logic) - Processing
3. **Database Layer** - Data storage

**N-Tier Architecture**: Multiple application servers distributing business logic

**SOA (Service-Oriented Architecture)**: 
- Services communicate through a service bus
- Key principles: Encapsulation, Autonomy, Interface, Integration, Standardized Contracts, Reusability

**Cloud Deployment Phases**:
1. Pilot Phase (testing)
2. Deployment & Integration Phase (full rollout)
3. Full Production/Operational Phase`,
    keyConcepts: [
      {
        title: "Two-Tier Architecture",
        description: "Direct connection between client and server. Server handles SQL/transaction processing, client handles UI.",
        analogy: "Like calling a restaurant directly to order — simple but doesn't scale well."
      },
      {
        title: "Three-Tier Architecture",
        description: "Presentation Layer → Application Layer → Database Layer. Better separation of concerns.",
        analogy: "Like ordering through an app (presentation), which contacts the kitchen (application), which gets ingredients from storage (database)."
      },
      {
        title: "Presentation Layer",
        description: "Top layer, handles user interface. Communicates with Application Layer through user actions.",
        analogy: "The restaurant menu and front desk."
      },
      {
        title: "Application Layer",
        description: "Also called Business Logic Layer. Acts as mediator between Presentation and Database. Contains all business logic.",
        analogy: "The kitchen where all the cooking (processing) happens."
      },
      {
        title: "Database Layer",
        description: "Stores data. Handles CRUD operations (Create, Read, Update, Delete).",
        analogy: "The pantry/storage room with all ingredients."
      },
      {
        title: "SOA (Service-Oriented Architecture)",
        description: "Architecture using different services with flexible, loose, standard interfaces. Uses service bus for integration.",
        analogy: "Like a mall with different stores (services) all connected by common hallways (service bus)."
      },
      {
        title: "Cloud Deployment Phases",
        description: "Pilot → Deployment & Integration → Full Production. Each phase has specific goals and activities.",
        analogy: "Like opening a new store: test in one location, then expand to more, then operate fully."
      }
    ],
    definitions: [
      {
        term: "ODBC",
        definition: "Open Database Connectivity - API allowing client programs to call DBMS.",
        examTip: "Used in Two-Tier architecture",
        mcqTrap: "ODBC requires software on BOTH client and server."
      },
      {
        term: "JDBC",
        definition: "Java Database Connectivity - Allows Java programs to access multiple DBMSs.",
        examTip: "Java-specific database connectivity",
        mcqTrap: "JDBC is for Java, ODBC is language-agnostic."
      },
      {
        term: "Loose Coupling",
        definition: "Components can operate independently with minimal dependencies.",
        examTip: "Key feature of SOA",
        mcqTrap: "Loose ≠ No connection. Components still interact but aren't dependent."
      },
      {
        term: "Service Bus",
        definition: "Common interface for services to communicate in SOA.",
        examTip: "Central communication hub in SOA",
        mcqTrap: "Service bus is logical, not physical."
      },
      {
        term: "Pilot Phase",
        definition: "Initial testing phase with small group to validate functionality.",
        examTip: "First phase of cloud deployment",
        mcqTrap: "Pilot is for TESTING, not production use."
      },
      {
        term: "Dynamic Provisioning",
        definition: "Services can be added, removed, or upgraded at any time.",
        examTip: "SOA principle enabling flexibility",
        mcqTrap: "Dynamic doesn't mean automatic — it means flexible timing."
      }
    ],
    comparisonTables: [
      {
        title: "Two-Tier vs Three-Tier Architecture",
        headers: ["Aspect", "Two-Tier", "Three-Tier"],
        rows: [
          ["Layers", "Client + Server", "Presentation + Application + Database"],
          ["Scalability", "Limited", "Better"],
          ["Coupling", "Tight", "Loose"],
          ["Flexibility", "Low", "High"],
          ["Maintenance", "Harder", "Easier"]
        ]
      },
      {
        title: "SOA Key Principles",
        headers: ["Principle", "Description", "Benefit"],
        rows: [
          ["Encapsulation", "Hide internal details", "Simplicity"],
          ["Autonomy", "Services operate independently", "Reliability"],
          ["Interface", "Clear contract for interaction", "Interoperability"],
          ["Integration", "Connect service components", "Complete systems"],
          ["Standardized Contracts", "Common communication rules", "Consistency"],
          ["Reusability", "Use services across systems", "Efficiency"]
        ]
      },
      {
        title: "Cloud Deployment Phases",
        headers: ["Phase", "Purpose", "Activities"],
        rows: [
          ["Pilot", "Initial testing", "Small group testing, validation"],
          ["Deployment & Integration", "Full rollout", "Migration, configuration, security"],
          ["Full Production", "Live operation", "Monitoring, scaling, optimization"]
        ]
      }
    ],
    examTraps: [
      "Two-Tier has LIMITED scalability due to direct connection",
      "Three-Tier separates business logic into its OWN layer",
      "Application Layer is also called Business Logic Layer",
      "SOA uses SERVICE BUS for integration, not direct connections",
      "Loose coupling ≠ no dependencies, just minimal dependencies",
      "Pilot phase is for TESTING, not production",
      "SOA is for HETEROGENEOUS, COMPLEX systems",
      "Reusability is a KEY benefit of SOA",
      "N-Tier distributes business logic across multiple servers"
    ],
    memoryTricks: [
      {
        concept: "Three Layers",
        mnemonic: "PAD: Presentation → Application → Database"
      },
      {
        concept: "SOA Principles",
        mnemonic: "EAIIDS: Encapsulation, Autonomy, Interface, Integration, Dynamic, Standards (Reusability)"
      },
      {
        concept: "Deployment Phases",
        mnemonic: "PIF: Pilot → Integration → Full production"
      },
      {
        concept: "Two-Tier Limitations",
        mnemonic: "SCALED: Server overload, Coupling, Adaptability, Limited flexibility, Exposed data, Direct connection"
      }
    ],
    quickRevision: [
      "Two-Tier: Client ↔ Server, limited scalability, tight coupling",
      "Three-Tier: Presentation ↔ Application ↔ Database",
      "Application Layer = Business Logic Layer (middle layer)",
      "N-Tier: Distributed business logic across multiple servers",
      "SOA: Service-oriented, loose coupling, service bus",
      "SOA principles: Encapsulation, Autonomy, Interface, Integration, Contracts, Reusability",
      "Deployment: Pilot → Deployment/Integration → Full Production"
    ],
    diagrams: [
      {
        title: "Three-Tier Architecture",
        code: `graph TB
    P[Presentation Layer<br/>User Interface] --> A[Application Layer<br/>Business Logic]
    A --> D[Database Layer<br/>Data Storage]
    
    style P fill:#ec4899,color:#fff
    style A fill:#f59e0b,color:#fff
    style D fill:#22c55e,color:#fff`
      },
      {
        title: "SOA Architecture",
        code: `graph LR
    subgraph Services
        S1[Service A]
        S2[Service B]
        S3[Service C]
    end
    
    SB[Service Bus] --> S1
    SB --> S2
    SB --> S3
    
    C[Consumers] --> SB
    
    style SB fill:#3b82f6,color:#fff
    style S1 fill:#22c55e,color:#fff
    style S2 fill:#22c55e,color:#fff
    style S3 fill:#22c55e,color:#fff`
      }
    ],
    mcqs: [
      {
        id: "c5-q1",
        question: "In Three-Tier architecture, the Application Layer is also called:",
        options: ["Presentation Layer", "Business Logic Layer", "Database Layer", "Client Layer"],
        correctAnswer: 1,
        explanation: "Application Layer is also known as Business Logic Layer or Logical Layer. It contains all business logic.",
        difficulty: "beginner"
      },
      {
        id: "c5-q2",
        question: "Two-Tier architecture has which limitation?",
        options: ["Too many layers", "Limited scalability", "No database support", "Cannot use networks"],
        correctAnswer: 1,
        explanation: "Two-Tier has LIMITED SCALABILITY because server handles all requests directly.",
        difficulty: "beginner"
      },
      {
        id: "c5-q3",
        question: "SOA uses what for service communication?",
        options: ["Direct connections", "Service Bus", "File sharing", "Email"],
        correctAnswer: 1,
        explanation: "SOA uses a SERVICE BUS as a common interface for services to communicate.",
        difficulty: "beginner"
      },
      {
        id: "c5-q4",
        question: "Which phase involves initial testing with a small group?",
        options: ["Full Production", "Deployment Phase", "Pilot Phase", "Integration Phase"],
        correctAnswer: 2,
        explanation: "PILOT PHASE is for initial testing with a small group to validate functionality.",
        difficulty: "beginner"
      },
      {
        id: "c5-q5",
        question: "'Loose coupling' in SOA means:",
        options: ["No connections between services", "Minimal dependencies between components", "Services can't communicate", "Everything is tightly integrated"],
        correctAnswer: 1,
        explanation: "Loose coupling means components have MINIMAL dependencies and can operate independently.",
        difficulty: "intermediate"
      },
      {
        id: "c5-q6",
        question: "ODBC requires software installation on:",
        options: ["Client only", "Server only", "Both client and server", "Neither"],
        correctAnswer: 2,
        explanation: "ODBC requires necessary software installed on BOTH client and server machines.",
        difficulty: "intermediate"
      },
      {
        id: "c5-q7",
        question: "SOA is designed for which type of systems?",
        options: ["Simple, homogeneous systems", "Complex, heterogeneous systems", "Standalone applications", "Local networks only"],
        correctAnswer: 1,
        explanation: "SOA is for HETEROGENEOUS, COMPLEX systems that need flexible, interoperable architecture.",
        difficulty: "intermediate"
      },
      {
        id: "c5-q8",
        question: "Service reusability in SOA means:",
        options: ["Services must be rebuilt each time", "Services can be used across different systems", "Services have limited use", "Services expire after one use"],
        correctAnswer: 1,
        explanation: "SERVICE REUSABILITY means once developed, services can be reused across different systems.",
        difficulty: "beginner"
      }
    ]
  },
  {
    id: 6,
    title: "Cloud Security",
    shortTitle: "Security",
    description: "CIA model, encryption, identity management, and security challenges",
    estimatedTime: "55 min",
    icon: "🔒",
    overview: `Cloud security is critical because data is stored outside your physical control, infrastructure is shared, and access is global.

**CIA Security Model:**
- **C**onfidentiality - Only authorized users access data
- **I**ntegrity - Data cannot be altered without detection
- **A**vailability - Systems remain accessible

**Security Risks:**
1. Data in Transit (network attacks, MITM)
2. Data at Rest (storage, internal access)
3. Access Control (authentication challenges)
4. Post-Access (data leakage, screenshots)
5. Legal Compliance (cross-border laws)

**Encryption Types:**
- **RSA** - Public/private key pairs (asymmetric)
- **AES** - Symmetric, fast, used for storage
- **DES** - Old, insecure (small key size)

**Key Concept:** Identity becomes the main security boundary in cloud (no fixed perimeter).`,
    keyConcepts: [
      {
        title: "CIA Security Model",
        description: "Three pillars: Confidentiality (authorized access only), Integrity (no unauthorized changes), Availability (always accessible).",
        analogy: "Like a bank vault: only authorized people enter (C), money can't be altered (I), bank is always open (A)."
      },
      {
        title: "Data in Transit",
        description: "Data moving through the network. Vulnerable to interception and MITM attacks. Solution: TLS/HTTPS encryption.",
        analogy: "Like sending a package — it can be intercepted during delivery."
      },
      {
        title: "Data at Rest",
        description: "Stored data. Providers may have internal access. Solution: Encryption at rest + key management.",
        analogy: "Like items in storage — protected from theft but accessible to facility staff."
      },
      {
        title: "RSA Encryption",
        description: "Asymmetric encryption using public/private key pairs. Public key encrypts, private key decrypts.",
        analogy: "Like a mailbox — anyone can put mail in (public key), only you can open it (private key)."
      },
      {
        title: "AES Encryption",
        description: "Symmetric encryption standard. Fast, efficient, used for storing cloud data.",
        analogy: "Like a safe with one key — same key locks and unlocks."
      },
      {
        title: "Identity-Centric Security",
        description: "In cloud, identity becomes the main security boundary since there's no fixed network perimeter.",
        analogy: "Like an airport — you're verified by who you are (identity), not just where you're from."
      },
      {
        title: "Content-Centric Security",
        description: "Protection travels with the data. Works everywhere the data goes, unlike container-based security.",
        analogy: "Like a locked briefcase — protection stays with contents wherever they go."
      }
    ],
    definitions: [
      {
        term: "Confidentiality",
        definition: "Only authorized users can access data.",
        examTip: "Part of CIA triad - focuses on ACCESS control",
        mcqTrap: "Confidentiality ≠ privacy. Confidentiality is about authorization."
      },
      {
        term: "Integrity",
        definition: "Data cannot be altered without detection.",
        examTip: "Ensures data ACCURACY and RELIABILITY",
        mcqTrap: "Integrity doesn't prevent changes — it DETECTS unauthorized changes."
      },
      {
        term: "Availability",
        definition: "Systems and data must remain accessible.",
        examTip: "Measured in uptime percentages (99.9%, etc.)",
        mcqTrap: "Availability isn't just 'always on' — it's about being accessible when needed."
      },
      {
        term: "MITM (Man-in-the-Middle)",
        definition: "Attack where attacker intercepts communication between two parties.",
        examTip: "Threat to DATA IN TRANSIT",
        mcqTrap: "MITM can happen even on encrypted channels if certificates are compromised."
      },
      {
        term: "TLS/HTTPS",
        definition: "Transport Layer Security - encrypts communication channels between browser and server.",
        examTip: "Solution for DATA IN TRANSIT security",
        mcqTrap: "HTTPS = HTTP + TLS. They're not alternatives — HTTPS uses TLS."
      },
      {
        term: "AES-256",
        definition: "Advanced Encryption Standard with 256-bit key. Industry standard for symmetric encryption.",
        examTip: "Used for DATA AT REST",
        mcqTrap: "AES is SYMMETRIC (same key for encrypt/decrypt)."
      },
      {
        term: "RSA",
        definition: "Asymmetric encryption using public/private key pairs.",
        examTip: "Used for secure communication and authentication",
        mcqTrap: "RSA is ASYMMETRIC (different keys for encrypt/decrypt)."
      },
      {
        term: "KMS (Key Management System)",
        definition: "System for securely storing and managing encryption keys.",
        examTip: "Examples: AWS KMS, Azure Key Vault",
        mcqTrap: "KMS protects KEK (Key Encryption Key), not just DEK."
      },
      {
        term: "Container-based Security",
        definition: "Protects file location. Fails after access is granted.",
        examTip: "Traditional security approach",
        mcqTrap: "Once file is accessed, container security no longer protects it."
      },
      {
        term: "Content-based Security",
        definition: "Protection travels with the data. Works everywhere data goes.",
        examTip: "Modern approach for cloud security",
        mcqTrap: "More complex to implement but more persistent protection."
      }
    ],
    comparisonTables: [
      {
        title: "CIA Security Model",
        headers: ["Principle", "Focus", "Example Threat", "Protection"],
        rows: [
          ["Confidentiality", "Who can access", "Unauthorized access", "Encryption, access control"],
          ["Integrity", "Data accuracy", "Tampering, corruption", "Hashing, digital signatures"],
          ["Availability", "System access", "DDoS, downtime", "Redundancy, failover"]
        ]
      },
      {
        title: "Symmetric vs Asymmetric Encryption",
        headers: ["Aspect", "Symmetric (AES)", "Asymmetric (RSA)"],
        rows: [
          ["Keys", "Same key for both", "Public + Private key pair"],
          ["Speed", "Fast", "Slower"],
          ["Use case", "Data at rest", "Key exchange, authentication"],
          ["Key distribution", "Challenge (secure sharing)", "Easier (public key shareable)"]
        ]
      },
      {
        title: "Container vs Content Security",
        headers: ["Aspect", "Container-based", "Content-based"],
        rows: [
          ["Protection scope", "File location", "Data itself"],
          ["After access", "Protection fails", "Protection continues"],
          ["Portability", "Location-dependent", "Works everywhere"],
          ["Complexity", "Lower", "Higher"]
        ]
      },
      {
        title: "Security Risk Layers",
        headers: ["Layer", "Risk", "Solution"],
        rows: [
          ["Data in Transit", "Interception, MITM", "TLS/HTTPS encryption"],
          ["Data at Rest", "Internal access, breaches", "Encryption + KMS"],
          ["Access Control", "Unauthorized access", "MFA, identity management"],
          ["Post-Access", "Data leakage", "DLP, content security"],
          ["Legal", "Compliance conflicts", "Data residency, policies"]
        ]
      }
    ],
    examTraps: [
      "AES is SYMMETRIC, RSA is ASYMMETRIC",
      "TLS is for data IN TRANSIT, AES is for data AT REST",
      "DES is INSECURE due to small key size — use AES instead",
      "MD5 and SHA-1 are BROKEN — use SHA-256",
      "Container security fails AFTER access is granted",
      "Identity is the security BOUNDARY in cloud (no perimeter)",
      "Public Wi-Fi is especially dangerous for data in transit",
      "GDPR vs US regulations = legal conflicts",
      "Humans optimize for CONVENIENCE, not security",
      "Post-access risk exists even with authentication"
    ],
    memoryTricks: [
      {
        concept: "CIA Triad",
        mnemonic: "CIA: Confidentiality (access), Integrity (accuracy), Availability (access-ability)"
      },
      {
        concept: "Symmetric vs Asymmetric",
        mnemonic: "Symmetric = Same key, Asymmetric = Asymmetric (different) keys"
      },
      {
        concept: "AES vs RSA",
        mnemonic: "AES = At rest (storage), RSA = Ready to Send (communication)"
      },
      {
        concept: "Hashing Standards",
        mnemonic: "MD5/SHA-1 = Bad (Broken), SHA-256 = Safe (Standard)"
      }
    ],
    quickRevision: [
      "CIA: Confidentiality, Integrity, Availability",
      "Data in transit: TLS/HTTPS for encryption",
      "Data at rest: AES encryption + KMS",
      "AES = symmetric (same key), RSA = asymmetric (key pair)",
      "DES and MD5/SHA-1 are INSECURE",
      "Cloud has no perimeter — Identity is the boundary",
      "Container security fails after access, Content security travels with data",
      "Human factor is biggest security weakness"
    ],
    diagrams: [
      {
        title: "CIA Security Model",
        code: `graph TB
    subgraph CIA["CIA Security Triad"]
        C[Confidentiality<br/>Who can access?]
        I[Integrity<br/>Is data accurate?]
        A[Availability<br/>Can we access it?]
    end
    
    C --> E1[Encryption]
    C --> E2[Access Control]
    I --> E3[Hashing]
    I --> E4[Digital Signatures]
    A --> E5[Redundancy]
    A --> E6[Failover]
    
    style C fill:#22c55e,color:#fff
    style I fill:#f59e0b,color:#fff
    style A fill:#3b82f6,color:#fff`
      },
      {
        title: "Encryption Key Hierarchy",
        code: `graph TB
    D[Data] --> DEK[Data Encryption Key - DEK<br/>AES-256]
    DEK --> KEK[Key Encryption Key - KEK]
    KEK --> KMS[Key Management System<br/>AWS KMS / Azure Key Vault]
    
    style D fill:#ec4899,color:#fff
    style DEK fill:#f59e0b,color:#fff
    style KEK fill:#8b5cf6,color:#fff
    style KMS fill:#22c55e,color:#fff`
      }
    ],
    mcqs: [
      {
        id: "c6-q1",
        question: "The 'I' in CIA security model stands for:",
        options: ["Intelligence", "Integration", "Integrity", "Identity"],
        correctAnswer: 2,
        explanation: "CIA = Confidentiality, Integrity, Availability. Integrity ensures data cannot be altered without detection.",
        difficulty: "beginner"
      },
      {
        id: "c6-q2",
        question: "Which encryption type uses the same key for encryption and decryption?",
        options: ["RSA", "Asymmetric", "AES (Symmetric)", "Public-key"],
        correctAnswer: 2,
        explanation: "AES is SYMMETRIC encryption — same key for both encryption and decryption.",
        difficulty: "beginner"
      },
      {
        id: "c6-q3",
        question: "TLS/HTTPS protects:",
        options: ["Data at rest", "Data in transit", "Data in database", "Stored files"],
        correctAnswer: 1,
        explanation: "TLS/HTTPS encrypts communication channels, protecting DATA IN TRANSIT.",
        difficulty: "beginner"
      },
      {
        id: "c6-q4",
        question: "Which hashing algorithm is considered BROKEN?",
        options: ["SHA-256", "SHA-512", "MD5", "All are secure"],
        correctAnswer: 2,
        explanation: "MD5 (and SHA-1) are BROKEN and insecure. SHA-256 is the modern standard.",
        difficulty: "intermediate"
      },
      {
        id: "c6-q5",
        question: "In cloud security, what becomes the main security boundary?",
        options: ["Network perimeter", "Firewall", "Identity", "Data center walls"],
        correctAnswer: 2,
        explanation: "Cloud has no fixed perimeter, so IDENTITY becomes the main security boundary.",
        difficulty: "intermediate"
      },
      {
        id: "c6-q6",
        question: "Content-based security differs from container-based in that:",
        options: ["It's cheaper", "Protection travels with the data", "It uses containers", "It only works offline"],
        correctAnswer: 1,
        explanation: "Content-based security = protection TRAVELS with data. Container-based fails after access.",
        difficulty: "intermediate"
      },
      {
        id: "c6-q7",
        question: "RSA encryption uses:",
        options: ["Single symmetric key", "Public and private key pair", "No keys", "Three keys"],
        correctAnswer: 1,
        explanation: "RSA is ASYMMETRIC, using a public/private KEY PAIR. Public encrypts, private decrypts.",
        difficulty: "beginner"
      },
      {
        id: "c6-q8",
        question: "What is the biggest security weakness according to the course?",
        options: ["Weak encryption", "Poor hardware", "Human factor", "Network speed"],
        correctAnswer: 2,
        explanation: "HUMAN FACTOR is the biggest weakness — humans optimize for convenience, not security.",
        difficulty: "intermediate"
      },
      {
        id: "c6-q9",
        question: "KMS is used for:",
        options: ["Managing user accounts", "Managing encryption keys", "Managing network traffic", "Managing databases"],
        correctAnswer: 1,
        explanation: "KMS (Key Management System) is for securely storing and managing ENCRYPTION KEYS.",
        difficulty: "beginner"
      },
      {
        id: "c6-q10",
        question: "DES encryption is considered insecure because of:",
        options: ["Too complex", "Small key size", "Too new", "Requires hardware"],
        correctAnswer: 1,
        explanation: "DES is insecure due to its SMALL KEY SIZE. AES replaced it as the standard.",
        difficulty: "intermediate"
      }
    ]
  }
]

export const courseInfo = {
  title: "Cloud Computing",
  subtitle: "Master the fundamentals for MCQ exam success",
  description: "A comprehensive, exam-oriented learning experience designed for deep understanding and long-term retention.",
  totalChapters: 6,
  totalStudyTime: "5-6 hours",
  author: "Dr. Midoun",
  university: "USDB1 University",
  year: "2025-2026"
}
