import { SectionHeading } from "../components/SectionHeading";
import { useState } from "react";

export function Approach() {
  const layers = [
    {
      number: "01",
      title: "Report",
      short: "Turn a run into evidence",
      description: "A framework is useful only when failure is easy to understand. Reports combine traces, screenshots, logs, and defect context so teams can diagnose an issue and reproduce it quickly.",
      tools: ["Allure", "Playwright Trace", "Screenshots", "Jira"],
      measure: "Time to root cause; defect escape rate",
    },
    {
      number: "02",
      title: "Tests",
      short: "Express business-critical behavior",
      description: "Tests focus on stable user journeys and contract boundaries. Assertions verify observable behavior rather than implementation details, while names keep coverage readable.",
      tools: ["Playwright", "Pytest", "BDD", "API contracts"],
      measure: "Critical journey coverage; signal reliability",
    },
    {
      number: "03",
      title: "Page objects",
      short: "Create one reusable interaction surface",
      description: "Page objects and API clients keep selectors, request structures, and workflow steps out of test cases. Shared components make suites easier to maintain and extend.",
      tools: ["POM", "Reusable components", "REST clients", "Locators"],
      measure: "Maintenance effort; reuse across suites",
    },
    {
      number: "04",
      title: "Fixtures",
      short: "Prepare the state each test needs",
      description: "Fixtures create consistent authentication, test data, environment state, and database setup. Isolation prevents previous runs from changing the outcome of the next one.",
      tools: ["Test data", "Auth state", "SQL", "Schema validation"],
      measure: "Run isolation; setup failure rate",
    },
    {
      number: "05",
      title: "Runner",
      short: "Execute fast, stable, repeatable runs",
      description: "The runner owns discovery, parallelization, retry policy, browser configuration, and result aggregation. It is designed for local debugging and unattended CI execution.",
      tools: ["Playwright Test", "Pytest", "TypeScript", "Python"],
      measure: "Execution time; flake rate; pass confidence",
    },
    {
      number: "06",
      title: "CI/CD",
      short: "Move quality feedback into delivery",
      description: "CI/CD connects the framework to every code change. Environment setup, test sharding, reporting, notifications, and release gates turn automation into a dependable delivery system.",
      tools: ["GitHub Actions", "Docker", "Kubernetes", "Release gates"],
      measure: "Feedback speed; pipeline reliability",
    },
  ];
  const [active, setActive] = useState(0);
  const layer = layers[active];

  return (
    <section id="layers" className="relative border-t border-[var(--color-border-soft)] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="10"
          eyebrow="Framework anatomy"
          title="Six layers. One dependable pipeline."
          description="A framework is only as strong as its weakest layer. Explore how I structure automation from CI/CD execution back to actionable evidence."
        />

        <div className="grid overflow-hidden border-y border-[var(--color-border)] lg:grid-cols-[0.72fr_1.28fr]">
          <div className="border-b border-[var(--color-border)] lg:border-b-0 lg:border-r">
            {layers.map((item, index) => (
              <button
                key={item.number}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={active === index}
                className={`flex min-h-16 w-full items-center gap-4 border-b border-[var(--color-border-soft)] px-5 text-left transition-colors last:border-b-0 sm:px-6 ${
                  active === index
                    ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                    : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
                }`}
              >
                <span className="font-mono text-xs">{item.number}</span>
                <span className="font-mono text-sm font-semibold">{item.title}</span>
                {active === index && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />}
              </button>
            ))}
          </div>

          <div className="flex min-h-[390px] flex-col justify-between bg-[var(--color-bg-raised)] p-6 sm:p-9">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
                Layer {layer.number} of 06
              </p>
              <h3 className="mt-4 text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
                {layer.title}
              </h3>
              <p className="mt-2 text-lg font-medium text-[var(--color-accent)]">{layer.short}</p>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-text-muted)]">{layer.description}</p>

              <div className="mt-7 flex flex-wrap gap-2">
                {layer.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-[var(--color-border)] px-3 py-1.5 font-mono text-xs text-[var(--color-text-muted)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-[var(--color-border)] pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-faint)]">Measure this layer</p>
              <p className="mt-2 text-sm text-[var(--color-text)]">{layer.measure}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
