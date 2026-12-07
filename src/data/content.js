export const basicInfo = {
  name: 'Jashwanth Rami Kopparthi',
  title: 'Web Developer in training',
  program: 'Red River College Polytechnic',
  summary:
    'I am a web development student building responsive, tested and deployable web applications. This portfolio collects the work I have completed so far in my program, from static sites to a Dockerized React app with a CI/CD pipeline.',
  github: 'https://github.com/jkopparthi',
};

export const work = [
  {
    title: 'Fruitopia Co',
    description: 'An e-commerce site built with Ruby on Rails.',
    image: `${process.env.PUBLIC_URL}/images/fruitopia-co.svg`,
    link: 'https://github.com/jkopparthi/Fruitopia-Co',
    tech: ['Ruby', 'Rails'],
  },
  {
    title: 'Maayi Industries',
    description:
      'A PHP and MySQL web app for a wholesale distributor: product catalog, distributor accounts, cart and orders, and an admin dashboard. It started as a school project.',
    image: `${process.env.PUBLIC_URL}/images/maayi-industries.svg`,
    link: 'https://github.com/jkopparthi/maayi_industries',
    tech: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
  },
  {
    title: 'UI Garden',
    description:
      'My TypeScript component library, built and documented as a reusable set of UI components.',
    image: `${process.env.PUBLIC_URL}/images/ui-garden.svg`,
    link: 'https://github.com/jkopparthi/kopparthi_jashwanth_ui_garden',
    tech: ['TypeScript', 'Storybook'],
  },
  {
    title: 'UI Garden Build Checks',
    description:
      'The UI Garden project with build checks added: linting, formatting and automated testing.',
    image: `${process.env.PUBLIC_URL}/images/ui-garden-build-checks.svg`,
    link: 'https://github.com/jkopparthi/-kopparthi_jashwanth_ui_garden_build_checks',
    tech: ['TypeScript', 'CI'],
  },
  {
    title: 'Transit Explore',
    description: 'A front-end project built with HTML and CSS.',
    image: `${process.env.PUBLIC_URL}/images/transit-explore.svg`,
    link: 'https://github.com/jkopparthi/transit_explore',
    tech: ['HTML', 'CSS'],
  },
  {
    title: 'Wage App',
    description: 'A C# application built for a programming course.',
    image: `${process.env.PUBLIC_URL}/images/wage-app.svg`,
    link: 'https://github.com/jkopparthi/wageapp',
    tech: ['C#'],
  },
  {
    title: 'Agile Assignment (U6)',
    description: 'A Ruby assignment focused on agile practices.',
    image: `${process.env.PUBLIC_URL}/images/agile-assignment-u6.svg`,
    link: 'https://github.com/jkopparthi/u6',
    tech: ['Ruby', 'Agile'],
  },
  {
    title: 'Rails Faker and Git Challenge',
    description:
      'A Ruby on Rails exercise that seeds data with Faker and practises a clean Git workflow.',
    image: `${process.env.PUBLIC_URL}/images/rails-faker-and-git-challenge.svg`,
    link: 'https://github.com/jkopparthi/U5---Rails-Faker-and-Git-Challenge',
    tech: ['Ruby', 'Rails', 'Git'],
  },
  {
    title: 'Assignment 11',
    description: 'A front-end course assignment built with HTML and CSS.',
    image: `${process.env.PUBLIC_URL}/images/assignment-11.svg`,
    link: 'https://github.com/jkopparthi/Assignment-11',
    tech: ['HTML', 'CSS'],
  },
];

export const skills = {
  description:
    'I work across the stack, with a growing focus on testing, automation and delivery pipelines.',
  languagesAndFrameworks: [
    'JavaScript',
    'TypeScript',
    'React',
    'HTML',
    'CSS',
    'PHP',
    'MySQL',
    'Ruby',
    'Rails',
    'C#',
  ],
  tools: [
    'Git & GitHub',
    'Docker',
    'Storybook',
    'ESLint',
    'Prettier',
    'Husky',
    'GitHub Actions',
    'VS Code',
  ],
};

export const resources = [
  {
    title: 'React Documentation',
    image: `${process.env.PUBLIC_URL}/images/react.svg`,
    summary: 'The official guide for learning modern React.',
    link: 'https://react.dev',
  },
  {
    title: 'Docker Docs',
    image: `${process.env.PUBLIC_URL}/images/docker.svg`,
    summary: 'Reference for Dockerfiles, images and containers.',
    link: 'https://docs.docker.com',
  },
  {
    title: 'Storybook Docs',
    image: `${process.env.PUBLIC_URL}/images/storybook.svg`,
    summary: 'Build and document UI components in isolation.',
    link: 'https://storybook.js.org/docs',
  },
  {
    title: 'MDN Web Docs',
    image: `${process.env.PUBLIC_URL}/images/mdn.svg`,
    summary: 'The go-to reference for HTML, CSS and JavaScript.',
    link: 'https://developer.mozilla.org',
  },
];

export const developerSetup = {
  vscode: [
    'ESLint and Prettier extensions, with format on save enabled',
    'GitHub Pull Requests and Docker extensions',
    'Theme: Dark Modern',
  ],
  terminal: [
    'Integrated VS Code terminal using zsh (or bash on Linux)',
    'Git aliases for status, log and branch shortcuts',
    'Node installed through nvm',
  ],
  font: 'Fira Code at 14px with ligatures enabled',
};
