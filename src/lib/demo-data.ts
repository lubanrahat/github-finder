export interface RepoData {
  id: number;
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
}

export interface ActivityEvent {
  id: string;
  type: 'PushEvent' | 'PullRequestEvent' | 'IssuesEvent' | 'CreateEvent' | 'WatchEvent';
  repo: string;
  date: string;
  detail: string;
}

export interface DeveloperProfile {
  username: string;
  name: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  publicRepos: number;
  location: string;
  company: string;
  blog: string;
  joinedDate: string;
  skills: string[];
  repos: RepoData[];
  events: ActivityEvent[];
  contributions: { date: string; count: number }[];
}

export const DEMO_PROFILES: Record<string, DeveloperProfile> = {
  tiangolo: {
    username: "tiangolo",
    name: "Sebastián Ramírez",
    avatar: "https://avatars.githubusercontent.com/u/1326245?v=4",
    bio: "Creator of FastAPI, Typer, SQLModel, Asyncer, and others. Developer, creator, builder. 🚀",
    followers: 18900,
    following: 112,
    publicRepos: 184,
    location: "Berlin, Germany",
    company: "FastAPI / Independent",
    blog: "https://tiangolo.com",
    joinedDate: "Mar 19, 2012",
    skills: ["Python", "TypeScript", "FastAPI", "Docker", "SQLAlchemy", "Go", "React", "Rust"],
    repos: [
      {
        id: 1,
        name: "fastapi",
        description: "FastAPI framework, high performance, easy to learn, fast to code, ready for production",
        language: "Python",
        stars: 72400,
        forks: 6300,
        url: "https://github.com/tiangolo/fastapi",
        updatedAt: "2 hours ago"
      },
      {
        id: 2,
        name: "typer",
        description: "Typer, build great CLIs. Easy to code. Based on Python type hints.",
        language: "Python",
        stars: 14200,
        forks: 520,
        url: "https://github.com/tiangolo/typer",
        updatedAt: "1 day ago"
      },
      {
        id: 3,
        name: "sqlmodel",
        description: "SQL databases in Python, designed for simplicity, compatibility, and robustness.",
        language: "Python",
        stars: 12500,
        forks: 680,
        url: "https://github.com/tiangolo/sqlmodel",
        updatedAt: "3 days ago"
      },
      {
        id: 4,
        name: "asyncer",
        description: "Asyncer, amazing async and await in Python, focused on developer experience.",
        language: "Python",
        stars: 3800,
        forks: 110,
        url: "https://github.com/tiangolo/asyncer",
        updatedAt: "1 week ago"
      },
      {
        id: 5,
        name: "dockershelly",
        description: "Custom Docker image generator for highly optimized microservices with Python.",
        language: "Dockerfile",
        stars: 1800,
        forks: 140,
        url: "https://github.com/tiangolo/dockershelly",
        updatedAt: "2 weeks ago"
      },
      {
        id: 6,
        name: "uwsgi-nginx-flask-docker",
        description: "Docker image with uWSGI and Nginx for Flask applications in Python.",
        language: "Nginx",
        stars: 3400,
        forks: 890,
        url: "https://github.com/tiangolo/uwsgi-nginx-flask-docker",
        updatedAt: "1 month ago"
      }
    ],
    events: [
      { id: "e1", type: "PushEvent", repo: "tiangolo/fastapi", date: "2 hours ago", detail: "Pushed 3 commits to master: Fix OpenAPI reference serialization" },
      { id: "e2", type: "PullRequestEvent", repo: "tiangolo/fastapi", date: "5 hours ago", detail: "Merged PR #1042: Add support for custom Pydantic JSON encoders" },
      { id: "e3", type: "IssuesEvent", repo: "tiangolo/typer", date: "1 day ago", detail: "Closed issue #583: Support default arguments in nested groups" },
      { id: "e4", type: "WatchEvent", repo: "pydantic/pydantic", date: "2 days ago", detail: "Starred repository pydantic/pydantic" },
      { id: "e5", type: "CreateEvent", repo: "tiangolo/asyncer-beta", date: "5 days ago", detail: "Created repository branch 'feat/taskgroups'" }
    ],
    contributions: Array.from({ length: 365 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (364 - i));
      const count = Math.random() > 0.3 ? Math.floor(Math.random() * 8) : 0;
      return { date: d.toISOString().split("T")[0], count };
    })
  },
  yyx990803: {
    username: "yyx990803",
    name: "Evan You",
    avatar: "https://avatars.githubusercontent.com/u/499550?v=4",
    bio: "Creator of Vue.js, Vite, and Rolldown. Independent open source developer.",
    followers: 94800,
    following: 98,
    publicRepos: 215,
    location: "Singapore",
    company: "Vue / Vite Land",
    blog: "https://evanyou.me",
    joinedDate: "Nov 27, 2010",
    skills: ["TypeScript", "Rust", "JavaScript", "Vue", "Vite", "Rolldown", "HTML", "Node"],
    repos: [
      {
        id: 11,
        name: "vue",
        description: "Vue.js is a progressive, incrementally-adoptable JavaScript framework for building UI on the web.",
        language: "TypeScript",
        stars: 206400,
        forks: 34100,
        url: "https://github.com/vuejs/core",
        updatedAt: "1 hour ago"
      },
      {
        id: 12,
        name: "vite",
        description: "Next generation frontend tooling. It's fast! Extremely fast.",
        language: "TypeScript",
        stars: 64800,
        forks: 5700,
        url: "https://github.com/vitejs/vite",
        updatedAt: "30 mins ago"
      },
      {
        id: 13,
        name: "rolldown",
        description: "Fast Rust-based bundler for JavaScript/TypeScript, fully compatible with Rollup.",
        language: "Rust",
        stars: 9200,
        forks: 340,
        url: "https://github.com/rolldown/rolldown",
        updatedAt: "3 hours ago"
      },
      {
        id: 14,
        name: "vue-cli",
        description: "Standard Tooling for Vue.js Development, fully modular and plugin-based.",
        language: "JavaScript",
        stars: 29500,
        forks: 6800,
        url: "https://github.com/vuejs/vue-cli",
        updatedAt: "1 week ago"
      },
      {
        id: 15,
        name: "vue-router",
        description: "The official router for Vue.js, deeply integrated and highly customizable.",
        language: "TypeScript",
        stars: 19400,
        forks: 5900,
        url: "https://github.com/vuejs/vue-router",
        updatedAt: "4 days ago"
      },
      {
        id: 16,
        name: "petite-vue",
        description: "An alternative distribution of Vue optimized for progressive enhancement.",
        language: "TypeScript",
        stars: 10400,
        forks: 460,
        url: "https://github.com/vuejs/petite-vue",
        updatedAt: "2 weeks ago"
      }
    ],
    events: [
      { id: "e6", type: "PushEvent", repo: "rolldown/rolldown", date: "30 mins ago", detail: "Pushed 5 commits: Support circular chunk splitting algorithms" },
      { id: "e7", type: "PullRequestEvent", repo: "vitejs/vite", date: "2 hours ago", detail: "Approved PR #15243: Optimize source map resolving performance in dev server" },
      { id: "e8", type: "CreateEvent", repo: "vuejs/core", date: "1 day ago", detail: "Created tag v3.5.0-alpha.2 for Vue core releases" },
      { id: "e9", type: "IssuesEvent", repo: "vitejs/vite", date: "2 days ago", detail: "Closed issue #14831: HMR bug in dynamic import with glob imports" },
      { id: "e10", type: "WatchEvent", repo: "rust-lang/rust", date: "4 days ago", detail: "Starred repository rust-lang/rust" }
    ],
    contributions: Array.from({ length: 365 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (364 - i));
      // Evan has tons of contributions, let's make it look busy!
      const count = Math.random() > 0.15 ? Math.floor(Math.random() * 12) : 0;
      return { date: d.toISOString().split("T")[0], count };
    })
  },
  torvalds: {
    username: "torvalds",
    name: "Linus Torvalds",
    avatar: "https://avatars.githubusercontent.com/u/1024?v=4",
    bio: "I do not read emails. Creator of Linux and Git. Pragmatic developer and engineer.",
    followers: 198000,
    following: 0,
    publicRepos: 7,
    location: "Portland, Oregon",
    company: "Linux Foundation",
    blog: "https://www.linuxfoundation.org",
    joinedDate: "Feb 23, 2008",
    skills: ["C", "Assembly", "Git", "Bash", "Linux", "Makefiles", "Hardware"],
    repos: [
      {
        id: 21,
        name: "linux",
        description: "Linux kernel source tree. The ultimate operating system kernel, powering the modern world.",
        language: "C",
        stars: 172900,
        forks: 51200,
        url: "https://github.com/torvalds/linux",
        updatedAt: "10 mins ago"
      },
      {
        id: 22,
        name: "git",
        description: "Git - fast, scalable, distributed revision control system. Built for speed and efficiency.",
        language: "C",
        stars: 48900,
        forks: 25400,
        url: "https://github.com/git/git",
        updatedAt: "4 days ago"
      },
      {
        id: 23,
        name: "subsurface-tracker",
        description: "Subsurface divelog software. Linus' personal diving logs tracking platform.",
        language: "C",
        stars: 1200,
        forks: 320,
        url: "https://github.com/torvalds/subsurface-tracker",
        updatedAt: "2 weeks ago"
      },
      {
        id: 24,
        name: "pesconvert",
        description: "PES file format converting software built for custom sewing and embroidery machines.",
        language: "C",
        stars: 280,
        forks: 48,
        url: "https://github.com/torvalds/pesconvert",
        updatedAt: "6 months ago"
      },
      {
        id: 25,
        name: "test-tso",
        description: "Helper scripts to stress test Intel TSO memory ordering constraints in user-space.",
        language: "C",
        stars: 180,
        forks: 25,
        url: "https://github.com/torvalds/test-tso",
        updatedAt: "1 year ago"
      }
    ],
    events: [
      { id: "e11", type: "PushEvent", repo: "torvalds/linux", date: "10 mins ago", detail: "Pushed 12 commits: Linux v6.15-rc1 release updates" },
      { id: "e12", type: "PullRequestEvent", repo: "torvalds/linux", date: "3 hours ago", detail: "Merged PR from x86/apic branch: Clean up stale APIC interrupt handling" },
      { id: "e13", type: "PushEvent", repo: "torvalds/linux", date: "1 day ago", detail: "Pushed 4 commits: Address critical security issue in virtual memory mapping" },
      { id: "e14", type: "IssuesEvent", repo: "torvalds/subsurface-tracker", date: "5 days ago", detail: "Closed issue #89: Support custom Bluetooth dive computer download protocols" },
      { id: "e15", type: "PushEvent", repo: "torvalds/linux", date: "1 week ago", detail: "Merged master pull request with core drivers updates" }
    ],
    contributions: Array.from({ length: 365 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (364 - i));
      // Linus commits consistently but less frequently on weekends
      const isWeekend = d.getDay() === 0 || d.getDay() === 6;
      const count = isWeekend 
        ? (Math.random() > 0.85 ? Math.floor(Math.random() * 2) : 0)
        : (Math.random() > 0.4 ? Math.floor(Math.random() * 6) + 1 : 0);
      return { date: d.toISOString().split("T")[0], count };
    })
  },
  gaearon: {
    username: "gaearon",
    name: "Dan Abramov",
    avatar: "https://avatars.githubusercontent.com/u/810438?v=4",
    bio: "React and Javascript developer. Co-author of Redux, Create React App, and React Hot Loader.",
    followers: 86400,
    following: 198,
    publicRepos: 270,
    location: "London, UK",
    company: "Bluesky / React Core Alumni",
    blog: "https://overreacted.io",
    joinedDate: "Jun 18, 2011",
    skills: ["JavaScript", "React", "TypeScript", "Redux", "HTML", "Node", "CSS", "Next.js"],
    repos: [
      {
        id: 31,
        name: "redux",
        description: "Predictable state container for JavaScript apps. The gold standard of React state management.",
        language: "TypeScript",
        stars: 60100,
        forks: 15400,
        url: "https://github.com/reduxjs/redux",
        updatedAt: "1 day ago"
      },
      {
        id: 32,
        name: "create-react-app",
        description: "Set up a modern web app by running one command. Configures Webpack, Babel, etc. seamlessly.",
        language: "JavaScript",
        stars: 101300,
        forks: 26800,
        url: "https://github.com/facebook/create-react-app",
        updatedAt: "2 days ago"
      },
      {
        id: 33,
        name: "react-hot-loader",
        description: "Tweak React components in real time. Experience unmatched hot module reloading.",
        language: "JavaScript",
        stars: 11900,
        forks: 980,
        url: "https://github.com/gaearon/react-hot-loader",
        updatedAt: "1 week ago"
      },
      {
        id: 34,
        name: "normalizr",
        description: "Normalizes nested JSON schemas against a schema for imperative state manipulation.",
        language: "JavaScript",
        stars: 21800,
        forks: 1300,
        url: "https://github.com/paularmstrong/normalizr",
        updatedAt: "1 month ago"
      },
      {
        id: 35,
        name: "overreacted.io",
        description: "Personal tech blog of Dan Abramov, built using Gatsby and optimized for static pages.",
        language: "JavaScript",
        stars: 4800,
        forks: 920,
        url: "https://github.com/gaearon/overreacted.io",
        updatedAt: "3 days ago"
      }
    ],
    events: [
      { id: "e16", type: "PushEvent", repo: "gaearon/overreacted.io", date: "1 day ago", detail: "Pushed 1 commit: Fix typo in 'My Decent Into React Server Components' post" },
      { id: "e17", type: "WatchEvent", repo: "bluesky-social/social-app", date: "2 days ago", detail: "Starred repository bluesky-social/social-app" },
      { id: "e18", type: "IssuesEvent", repo: "reduxjs/redux", date: "4 days ago", detail: "Closed issue #4252: Deprecation path warning for legacy store creation" },
      { id: "e19", type: "PullRequestEvent", repo: "facebook/react", date: "1 week ago", detail: "Approved PR #28312: Fix useTransition boundary re-render loop error" },
      { id: "e20", type: "WatchEvent", repo: "tc39/proposals", date: "2 weeks ago", detail: "Starred TC39 Javascript standards proposals" }
    ],
    contributions: Array.from({ length: 365 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (364 - i));
      const count = Math.random() > 0.4 ? Math.floor(Math.random() * 5) : 0;
      return { date: d.toISOString().split("T")[0], count };
    })
  },
  lubanrahat: {
    username: "lubanrahat",
    name: "Luban Rahat",
    avatar: "https://avatars.githubusercontent.com/u/61794595?v=4", // standard fallback avatar, let's make it real or beautiful
    bio: "Premium Web Application Architect, Full-Stack Engineer, and UX Enthusiast. Building high-performance SaaS platforms.",
    followers: 125,
    following: 89,
    publicRepos: 48,
    location: "Dhaka, Bangladesh",
    company: "Advanced Software Labs",
    blog: "https://lubanrahat.dev",
    joinedDate: "Mar 04, 2020",
    skills: ["TypeScript", "Next.js", "React", "Node.js", "PostgreSQL", "TailwindCSS", "Framer Motion", "GraphQL"],
    repos: [
      {
        id: 41,
        name: "github-profile-finder",
        description: "A gorgeous, high-fidelity dark-mode user dashboard for querying developer profiles, utilizing glassmorphism.",
        language: "TypeScript",
        stars: 350,
        forks: 42,
        url: "https://github.com/lubanrahat/github-profile",
        updatedAt: "Just now"
      },
      {
        id: 42,
        name: "saas-dashboard-starter",
        description: "An incredibly detailed Next.js boilerplate supporting absolute animations, shadcn integration, and custom charts.",
        language: "TypeScript",
        stars: 180,
        forks: 15,
        url: "https://github.com/lubanrahat/saas-dashboard-starter",
        updatedAt: "1 day ago"
      },
      {
        id: 43,
        name: "tailwind-v4-gradients",
        description: "A custom library containing elegant, dynamic mesh gradient classes and ambient backdrop animations for modern interfaces.",
        language: "CSS",
        stars: 98,
        forks: 8,
        url: "https://github.com/lubanrahat/tailwind-v4-gradients",
        updatedAt: "3 days ago"
      },
      {
        id: 44,
        name: "serverless-node-api",
        description: "Highly optimized AWS Lambda API template with cold-start optimization, strict TypeScript interfaces, and validation.",
        language: "JavaScript",
        stars: 142,
        forks: 24,
        url: "https://github.com/lubanrahat/serverless-node-api",
        updatedAt: "1 week ago"
      },
      {
        id: 45,
        name: "reactive-graph-visualizer",
        description: "Canvas-based, interactive nodes graphs visualizing real-time database schema structures and relation nodes.",
        language: "TypeScript",
        stars: 76,
        forks: 11,
        url: "https://github.com/lubanrahat/reactive-graph-visualizer",
        updatedAt: "3 weeks ago"
      }
    ],
    events: [
      { id: "e21", type: "PushEvent", repo: "lubanrahat/github-profile", date: "Just now", detail: "Pushed 4 commits: Release production-ready premium interface, styled skeletons, and offline switcher" },
      { id: "e22", type: "PullRequestEvent", repo: "lubanrahat/github-profile", date: "2 hours ago", detail: "Opened PR #1: Implement highly customizable responsive grids and SEO configuration" },
      { id: "e23", type: "CreateEvent", repo: "lubanrahat/saas-dashboard-starter", date: "1 day ago", detail: "Created tag v1.0.0 for core libraries standard setup" },
      { id: "e24", type: "IssuesEvent", repo: "lubanrahat/tailwind-v4-gradients", date: "2 days ago", detail: "Closed issue #4: Fix blur overlap bug in Safari browsers" },
      { id: "e25", type: "WatchEvent", repo: "tailwindlabs/tailwindcss", date: "3 days ago", detail: "Starred repository tailwindlabs/tailwindcss" }
    ],
    contributions: Array.from({ length: 365 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (364 - i));
      const count = Math.random() > 0.25 ? Math.floor(Math.random() * 9) : 0;
      return { date: d.toISOString().split("T")[0], count };
    })
  }
};
