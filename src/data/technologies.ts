export type DocsSource = {
  officialUrl: string;
  apiReferenceUrl?: string;
  githubUrl?: string;
};

export type TechnologyEntry = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  whyItMatters: string;
  coreTopics: string[];
  tools: string[];
  articleIdeas: string[];
  docsPath: string;
  docsSource: DocsSource;
};

export const technologyEntries: TechnologyEntry[] = [
  {
    slug: 'react',
    title: 'React',
    summary:
      'Component-driven frontend engineering, UI architecture, state modeling, and rendering performance.',
    description:
      'React remains central to modern frontend development because it scales from simple interfaces to large product surfaces. DevFlow treats React as an engineering discipline focused on predictable state, maintainable component design, and fast user experiences.',
    whyItMatters:
      'Teams that understand React deeply can ship interfaces faster, reduce UI bugs, and keep large applications easier to reason about.',
    coreTopics: [
      'Component boundaries and composition patterns',
      'State management strategies for growing applications',
      'Rendering performance, hydration, and perceived speed',
      'Testing, debugging, and maintainable frontend architecture',
    ],
    tools: ['React 19', 'TypeScript', 'Vite', 'Testing Library', 'TanStack Query'],
    articleIdeas: [
      'Designing component systems that avoid prop drilling chaos',
      'Fixing slow React screens with targeted rendering analysis',
      'Choosing between local state, context, and server-state patterns',
    ],
    docsPath: '/docs/react',
    docsSource: {
      officialUrl: 'https://react.dev',
      apiReferenceUrl: 'https://react.dev/reference/react',
      githubUrl: 'https://github.com/facebook/react',
    },
  },
  {
    slug: 'nextjs',
    title: 'Next.js',
    summary:
      'Production React with routing, rendering strategies, data fetching, and app architecture.',
    description:
      'Next.js connects frontend developer experience with production delivery. It gives teams powerful primitives for routing, server rendering, caching, and full-stack workflows without losing the flexibility of React.',
    whyItMatters:
      'A solid Next.js architecture helps teams improve performance, SEO, deployment ergonomics, and consistency across large frontend codebases.',
    coreTopics: [
      'App Router patterns and nested layouts',
      'Server components, client boundaries, and caching',
      'SEO, metadata, and rendering tradeoffs',
      'Building full-stack product flows on top of Next.js',
    ],
    tools: ['Next.js', 'React Server Components', 'TypeScript', 'Vercel', 'Edge Middleware'],
    articleIdeas: [
      'When to use server components versus client components',
      'Practical caching strategies for faster Next.js apps',
      'Structuring large Next.js repositories for long-term maintainability',
    ],
    docsPath: '/docs/nextjs',
    docsSource: {
      officialUrl: 'https://nextjs.org/docs',
      apiReferenceUrl: 'https://nextjs.org/docs/app/api-reference',
      githubUrl: 'https://github.com/vercel/next.js',
    },
  },
  {
    slug: 'typescript',
    title: 'TypeScript',
    summary:
      'Static typing for JavaScript — safer refactors, clearer contracts, and better tooling.',
    description:
      'TypeScript adds a type layer to JavaScript without sacrificing flexibility. It helps teams catch bugs early, document APIs through types, and scale codebases with confidence.',
    whyItMatters:
      'Strong TypeScript habits reduce runtime surprises, improve IDE support, and make cross-team collaboration smoother on large projects.',
    coreTopics: [
      'Type inference and narrowing',
      'Interfaces, types, and generics',
      'Utility types and mapped types',
      'Integration with React, Node, and build tooling',
    ],
    tools: ['TypeScript 5', 'tsconfig', 'ESLint', 'Vitest', 'tsc'],
    articleIdeas: [
      'Designing type-safe API contracts between frontend and backend',
      'Advanced generics patterns for reusable libraries',
      'Migrating a JavaScript codebase to TypeScript incrementally',
    ],
    docsPath: '/docs/typescript',
    docsSource: {
      officialUrl: 'https://www.typescriptlang.org/docs',
      apiReferenceUrl: 'https://www.typescriptlang.org/docs/handbook/intro.html',
      githubUrl: 'https://github.com/microsoft/TypeScript',
    },
  },
  {
    slug: 'django',
    title: 'Django',
    summary:
      'Batteries-included backend engineering for robust web products, APIs, admin flows, and data models.',
    description:
      'Django is a strong choice for teams that want speed without sacrificing structure. Its ecosystem supports monoliths, internal tools, product backends, and admin-heavy applications exceptionally well.',
    whyItMatters:
      'Django encourages disciplined models, mature authentication, and repeatable backend workflows that reduce accidental complexity.',
    coreTopics: [
      'Project structure, apps, and reusable domain logic',
      'ORM patterns, query optimization, and migrations',
      'Authentication, permissions, and admin customization',
      'Service boundaries and scaling a Django codebase',
    ],
    tools: ['Django', 'PostgreSQL', 'Celery', 'Redis', 'Gunicorn'],
    articleIdeas: [
      'Keeping a Django monolith clean as the team grows',
      'Finding and fixing slow Django ORM queries',
      'Using Django admin as a serious internal operations tool',
    ],
    docsPath: '/docs/django',
    docsSource: {
      officialUrl: 'https://docs.djangoproject.com',
      apiReferenceUrl: 'https://docs.djangoproject.com/en/stable/ref',
      githubUrl: 'https://github.com/django/django',
    },
  },
  {
    slug: 'django-rest-framework',
    title: 'Django REST Framework',
    summary:
      'API design, serializers, permissions, versioning, and maintainable backend interfaces.',
    description:
      'Django REST Framework helps teams expose clean APIs on top of Django applications. It is especially effective when paired with strong domain modeling and clear service boundaries.',
    whyItMatters:
      'Well-designed APIs reduce frontend friction, improve integration quality, and make product behavior easier to evolve safely.',
    coreTopics: [
      'Serializer design and validation strategy',
      'ViewSets, generic views, and custom endpoints',
      'Permissions, throttling, pagination, and filtering',
      'API versioning, performance tuning, and contract stability',
    ],
    tools: ['DRF', 'OpenAPI', 'JWT/Auth', 'Postman', 'pytest'],
    articleIdeas: [
      'Designing serializer layers that stay readable over time',
      'Choosing ViewSets versus explicit API views in DRF',
      'Reducing API latency in high-traffic Django REST services',
    ],
    docsPath: '/docs/django-rest-framework',
    docsSource: {
      officialUrl: 'https://www.django-rest-framework.org',
      apiReferenceUrl: 'https://www.django-rest-framework.org/api-guide/requests/',
      githubUrl: 'https://github.com/encode/django-rest-framework',
    },
  },
  {
    slug: 'system-design',
    title: 'System Design',
    summary:
      'Architecture thinking, tradeoffs, scalability, reliability, and communication between services.',
    description:
      'System design is where implementation detail meets product scale. DevFlow approaches it as a practical skill: understanding constraints, choosing tradeoffs, and designing systems that are understandable by teams.',
    whyItMatters:
      'Good system design prevents expensive rewrites, improves reliability, and helps engineers communicate architecture clearly across teams.',
    coreTopics: [
      'Scalability patterns and service decomposition',
      'Caching, queues, and asynchronous workflows',
      'Reliability, observability, and failure handling',
      'Tradeoff analysis for architecture decisions',
    ],
    tools: ['Redis', 'Kafka', 'PostgreSQL', 'Load Balancers', 'Monitoring'],
    articleIdeas: [
      'Designing systems that scale without becoming impossible to debug',
      'Choosing between synchronous and asynchronous workflows',
      'The tradeoffs behind monoliths, modular monoliths, and microservices',
    ],
    docsPath: '/docs/system-design',
    docsSource: {
      officialUrl: 'https://github.com/donnemartin/system-design-primer',
    },
  },
  {
    slug: 'devops',
    title: 'DevOps',
    summary:
      'Deployment pipelines, environment automation, observability, and operational discipline.',
    description:
      'DevOps is not just tooling. It is the operational layer that helps software move safely from a repository to production. DevFlow covers the workflows and systems that make releases reliable.',
    whyItMatters:
      'Strong DevOps practices shorten feedback loops, reduce production risk, and make engineering teams more confident when shipping changes.',
    coreTopics: [
      'CI/CD pipelines and release automation',
      'Environment consistency and infrastructure workflows',
      'Monitoring, alerting, and incident response habits',
      'Containerization, deployment strategies, and rollback design',
    ],
    tools: ['Docker', 'GitHub Actions', 'Terraform', 'Prometheus', 'Grafana'],
    articleIdeas: [
      'Building CI pipelines that stay fast as projects grow',
      'Observability basics every application team should know',
      'Safer deployment strategies for production systems',
    ],
    docsPath: '/docs/devops',
    docsSource: {
      officialUrl: 'https://docs.docker.com',
      apiReferenceUrl: 'https://docs.github.com/en/actions',
    },
  },
  {
    slug: 'linux',
    title: 'Linux',
    summary:
      'Shell workflows, server operations, debugging tools, and practical command-line fluency.',
    description:
      'Linux knowledge turns developers into more capable engineers. It improves debugging, deployment literacy, automation skills, and confidence when working close to production systems.',
    whyItMatters:
      'Teams with solid Linux habits can diagnose issues faster, automate repetitive work, and understand the environments where their software actually runs.',
    coreTopics: [
      'Shell productivity and command-line debugging',
      'Processes, networking, and resource inspection',
      'Permissions, services, and server administration basics',
      'Automation, scripting, and operational workflows',
    ],
    tools: ['bash', 'systemd', 'ssh', 'tmux', 'journalctl'],
    articleIdeas: [
      'Linux commands every software engineer should actually understand',
      'Debugging live server problems without panic',
      'Building repeatable shell workflows for everyday engineering',
    ],
    docsPath: '/docs/linux',
    docsSource: {
      officialUrl: 'https://www.kernel.org/doc/html/latest',
      apiReferenceUrl: 'https://man7.org/linux/man-pages',
    },
  },
];

export const technologyMap = Object.fromEntries(
  technologyEntries.map((entry) => [entry.slug, entry]),
) as Record<string, TechnologyEntry>;
