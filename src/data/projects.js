export const JUDGE_CASE_STUDY = {
  eyebrow: 'Featured Engineering Case Study',
  title: 'Online Coding Judge & Code Execution Engine',
  lead: 'Built the execution engine from scratch instead of calling an external Judge0 API — decoupling ingestion from sandboxed Docker execution over Redis queues, semaphores, and PostgreSQL.',
  repoUrl: 'https://github.com/Ayushivam22/online-coding-judge',
  demoUrl: 'https://judge-demo.ayushshivam.dev',
  metrics: [
    { label: 'Architecture', value: 'API + Worker Split' },
    { label: 'Isolation', value: 'Docker cgroups' },
    { label: 'Concurrency', value: 'Semaphore + Queue' },
    { label: 'Persistence', value: 'PostgreSQL + Redis' },
  ],
  pipelineNodes: [
    {
      id: 'client',
      step: '01',
      title: 'Client',
      subtitle: 'Code Editor & Submitter',
      protocol: 'HTTPS / JSON',
      summary:
        'Submits source code, language runtime, and problem ID, then subscribes/polls for deterministic state transitions without blocking the UI thread.',
      internals: [
        'Non-blocking submission POST returns immediate submissionId (202 Accepted)',
        'Tracks submission lifecycle: QUEUED → COMPILING → RUNNING → VERDICT',
        'Renders per-test-case stdout/stderr diffs, runtime (ms), and peak memory (KB)',
      ],
    },
    {
      id: 'api',
      step: '02',
      title: 'API Server',
      subtitle: 'Nginx + Express.js',
      protocol: 'REST + Validation',
      summary:
        'Handles auth, rate limiting, problem metadata, and persists the initial QUEUED record in PostgreSQL before pushing the job onto Redis.',
      internals: [
        'Stateless Express.js API fronted by Nginx reverse proxy',
        'Inserts submission row in PostgreSQL with initial status QUEUED',
        'Enqueues lightweight job payload { submissionId, language, code, problemId } to Redis',
      ],
    },
    {
      id: 'redis',
      step: '03',
      title: 'Redis Queue',
      subtitle: 'Async Job Broker',
      protocol: 'LPUSH / BRPOP',
      summary:
        'Decouples bursty HTTP traffic from heavy compilation and execution workloads so API latency stays flat under submission spikes.',
      internals: [
        'FIFO work queue absorbs traffic spikes without dropping requests',
        'Judge workers consume jobs asynchronously via blocking list pops',
        'Backpressure protects execution hosts from resource exhaustion',
      ],
    },
    {
      id: 'worker',
      step: '04',
      title: 'Judge Worker',
      subtitle: 'Semaphore & Waiting Queue',
      protocol: 'Bounded Concurrency',
      summary:
        'Dedicated judge execution server governing parallel container slots with a semaphore and internal waiting queue so CPU cores are never oversubscribed.',
      internals: [
        'Semaphore caps active parallel executions to safe host capacity (N permits)',
        'Excess dequeued jobs wait deterministically in an internal waiting queue',
        'Releases permit in a guaranteed finally block even on compile/runtime failure',
      ],
    },
    {
      id: 'docker',
      step: '05',
      title: 'Docker Container',
      subtitle: 'Isolated Sandbox',
      protocol: 'cgroups + Timeout',
      summary:
        'Compiles and executes untrusted user code inside ephemeral containers with strict CPU quotas, memory caps, disabled networking, and hard wall-clock timeouts.',
      internals: [
        'Strict memory (--memory) and CPU (--cpus) limits prevent fork bombs & OOM hosts',
        'Network disabled (--network=none) and ephemeral workspace mounted per job',
        'Two-stage compile + test-case runner distinguishes CE, TLE, MLE, RE, WA, and AC',
      ],
    },
    {
      id: 'result',
      step: '06',
      title: 'Execution Result',
      subtitle: 'PostgreSQL + PM2',
      protocol: 'ACID Commit',
      summary:
        'Normalizes stdout, computes exact verdict metrics, writes final execution state back to PostgreSQL, and cleans up temporary container artifacts.',
      internals: [
        'Updates verdict, execution time, memory footprint, and failing test case index',
        'Guarantees container & temp directory teardown after every run',
        'Managed on AWS EC2 with PM2 process supervision and Nginx routing',
      ],
    },
  ],
  deepDives: [
    {
      title: 'Decoupled API & Judge Servers',
      body: 'Separated the public API tier from the judge execution server so untrusted user code never shares CPU, memory, or process space with web request handling.',
    },
    {
      title: 'Asynchronous Redis Job Queue',
      body: 'Submissions return immediately with a job ID while Redis buffers work asynchronously, absorbing bursts without timing out HTTP connections.',
    },
    {
      title: 'Semaphore & Waiting Queue',
      body: 'Implemented a concurrency semaphore paired with a waiting queue on the judge server to bound active Docker containers and avoid CPU thrashing.',
    },
    {
      title: 'Docker Sandboxed Execution',
      body: 'Every submission runs inside an isolated Docker container with enforced CPU/memory limits, no network access, and strict execution timeouts.',
    },
    {
      title: 'Compile & Submission Lifecycle',
      body: 'Built the full pipeline from compilation error capture to test-case evaluation, persisting every lifecycle state transition in PostgreSQL.',
    },
    {
      title: 'AWS, Nginx & PM2 Deployment',
      body: 'Deployed on AWS infrastructure with Nginx reverse proxying and PM2 managing zero-downtime worker and API process lifecycles.',
    },
  ],
  stackTags: [
    'Node.js',
    'Express.js',
    'Redis',
    'Docker',
    'PostgreSQL',
    'AWS EC2',
    'Nginx',
    'PM2',
    'Linux cgroups',
    'REST APIs',
  ],
  lifecycleStates: [
    '01. QUEUED',
    '02. DEQUEUED',
    '03. PERMIT ACQUIRED',
    '04. COMPILING',
    '05. RUNNING IN DOCKER',
    '06. VERDICT COMMITTED',
  ],
};

export const SELECTED_PROJECTS = [
  {
    id: 'coding-judge',
    num: '01',
    category: 'Distributed Systems / Infrastructure',
    highlight: 'Custom Execution Engine',
    title: 'Online Coding Judge Platform',
    tagline: 'From-scratch sandboxed code execution without Judge0.',
    description:
      'Designed and built a multi-service coding judge featuring decoupled API and execution servers, Redis-backed asynchronous job queuing, semaphore-controlled concurrency, Docker CPU/memory isolation, and PostgreSQL persistence on AWS.',
    stack: ['Node.js', 'Express.js', 'Redis', 'Docker', 'PostgreSQL', 'AWS', 'Nginx', 'PM2'],
    accentBg: '#10201a',
    links: [
      { label: 'Explore Case Study', href: '#judge', primary: true, internal: true },
      { label: 'GitHub Repo', href: 'https://github.com/Ayushivam22/online-coding-judge', primary: false },
    ],
    previewType: 'judge',
  },
  {
    id: 'gymkhana',
    num: '02',
    category: 'Full-Stack Web Platform',
    highlight: '2,000+ Students Served',
    title: 'IIIT Bhagalpur Gymkhana Official Website',
    tagline: 'Official digital hub for student councils, clubs, and campus events.',
    description:
      'Engineered the official student community website for IIIT Bhagalpur using React and Tailwind CSS. Built a library of reusable UI components, integrated Cloudinary for optimized media delivery, and wired Web3Forms for frictionless student inquiries.',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Cloudinary', 'Web3Forms'],
    accentBg: '#1b3a2d',
    links: [
      { label: 'Live Website', href: 'https://gymkhana.iiitbh.ac.in', primary: true },
      { label: 'GitHub Repo', href: 'https://github.com/Ayushivam22/iiitbh-gymkhana', primary: false },
    ],
    previewType: 'gymkhana',
  },
  {
    id: 'ai-rag',
    num: '03',
    category: 'Experiments & Applied R&D',
    highlight: 'Local & Graph Workflows',
    title: 'AI & RAG Architecture Experiments',
    tagline: 'Hands-on exploration of retrieval pipelines, agent graphs, and local LLMs.',
    description:
      'A focused collection of engineering experiments exploring Retrieval-Augmented Generation (RAG), stateful multi-step flows with LangChain and LangGraph, vector database indexing, and local model inference using Ollama.',
    stack: ['LangChain', 'LangGraph', 'RAG', 'Ollama', 'Vector DBs', 'LLM Integrations'],
    accentBg: '#1c2529',
    links: [
      { label: 'View Experiments', href: 'https://github.com/Ayushivam22/rag-langgraph-lab', primary: true },
      { label: 'Architecture Notes', href: '#stack', primary: false, internal: true },
    ],
    previewType: 'rag',
  },
];

export const SHOWCASE_SLIDES = [
  {
    id: 'judge-ui',
    num: '01',
    title: 'Coding Judge',
    subtitle: 'Isolated Docker runner & queue telemetry',
    url: 'judge.ayushshivam.dev/submissions/sub_8942',
  },
  {
    id: 'gymkhana-ui',
    num: '02',
    title: 'IIIT Bhagalpur Gymkhana',
    subtitle: 'Official campus portal for 2,000+ students',
    url: 'gymkhana.iiitbh.ac.in',
  },
  {
    id: 'rag-ui',
    num: '03',
    title: 'AI / RAG Lab',
    subtitle: 'LangGraph + Ollama retrieval experiments',
    url: 'localhost:11434/rag-graph-trace',
  },
];
