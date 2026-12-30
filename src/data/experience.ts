export type Experience = {
  title: string;
  company: string;
  companyUrl?: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  bullets: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    title: "SDET - 1",
    company: "IMTF - Excellence in RegTech Solutions",
    companyUrl: "https://imtf.com/",
    location: "Bengaluru, Karnataka, India",
    start: "June 2026",
    end: "Present",
    current: true,
    bullets: [
      "Built a UI and API test automation framework in Playwright, TypeScript and JavaScript, with 60+ automated tests for enterprise compliance products.",
      "Automate UI, REST API, regression and end-to-end (E2E) test scenarios across 3 compliance product areas (AML, goAML and ACM), covering 7 API endpoints.",
      "Set up and maintain nightly deployments to Kubernetes (Amazon EKS) with Argo CD, using Amazon ECR to store and pull Docker images, so testing runs against current builds.",
      "Integrate automated test suites into GitHub Actions CI/CD pipelines for regression testing and release validation.",
      "Troubleshoot test, pipeline and environment failures through root cause analysis, separating product defects from deployment issues.",
      "Use GitHub Copilot and Claude Code to write, debug and refactor test code, with manual review before use.",
    ],
    stack: ["Playwright", "TypeScript", "JavaScript", "Python", "SQL", "REST API Testing", "CI/CD", "GitHub Actions", "Docker", "Kubernetes", "Argo CD", "AWS (EKS, ECR)", "Linux", "Jira", "qTest", "Zephyr"],
  },
  {
    title: "Software Engineer in Test",
    company: "bluecopa",
    companyUrl: "https://www.bluecopa.com/",
    location: "Bengaluru, Karnataka, India",
    start: "September 2025",
    end: "March 2026",
    current: false,
    bullets: [
      "Developed and maintained E2E, regression and cross-browser tests in Playwright (TypeScript) and Testsigma for critical user journeys.",
      "Automated REST API testing for 15+ endpoints with Pytest, Postman and JSON Schema validation, covering functional, negative and edge cases.",
      "Integrated automated tests into GitHub Actions CI/CD workflows with parallel execution.",
      "Stabilized flaky tests by tracing failures to their root cause.",
      "Reported, reproduced and verified defects with developers in an Agile/Scrum team.",
    ],
    stack: ["Playwright", "TypeScript", "Testsigma", "Pytest", "Postman", "REST API Testing", "GitHub Actions", "CI/CD", "Agile/Scrum"],
  },
  {
    title: "Data Science Intern",
    company: "Tooliqa Innovations LLP",
    companyUrl: "https://www.tooli.qa/",
    location: "Gurugram, Haryana, India",
    start: "February 2025",
    end: "August 2025",
    current: false,
    bullets: [
      "Developed 3+ REST APIs with Python, FastAPI, SQLAlchemy and Pydantic.",
      "Built an LLM-based document extraction pipeline with LangChain, using hierarchical chunking and few-shot prompting.",
      "Added schema validation to keep LLM output consistent for downstream analytics.",
      "Built a data conversion module that standardized 8 data formats between backend and frontend.",
    ],
    stack: ["Python", "FastAPI", "REST APIs", "SQLAlchemy", "Pydantic", "PostgreSQL", "LangChain", "LLM"],
  },
];
