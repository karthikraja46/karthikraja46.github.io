import { ArrowRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { Button } from "../components/Button";
import { PipelineConsole } from "../components/PipelineConsole";
import { profile } from "../data/profile";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto grid min-w-0 max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-rise min-w-0 flex flex-col justify-center">
          <div className="mb-7 inline-flex w-fit items-center gap-2 border-l-2 border-[var(--color-accent)] pl-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-accent)]" />
            SDET • Test Automation Engineer
          </div>

          <h1 className="w-full max-w-full text-5xl font-bold leading-[0.95] tracking-[-0.055em] text-[var(--color-text)] sm:text-6xl lg:text-[78px]">
            I build test automation.
          </h1>

          <h2 className="mt-5 w-full max-w-full text-2xl font-medium leading-snug text-[var(--color-accent)] sm:text-3xl">
            So releases fail less often.
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--color-text-muted)] sm:text-lg">
            {profile.mission}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#projects" icon={<ArrowRight className="h-4 w-4" />}>
              View Projects
            </Button>
            <Button href={profile.resumeFile} variant="ghost" download icon={<Download className="h-4 w-4" />}>
              Download Resume
            </Button>
            <Button href={profile.linkedin} variant="ghost" target="_blank" icon={<LinkedinIcon className="h-4 w-4" />}>
              LinkedIn
            </Button>
            <Button href="#contact" variant="ghost">
              Contact Me
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-5 font-mono text-xs text-[var(--color-text-faint)]">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[var(--color-accent)]">
              <GithubIcon className="h-3.5 w-3.5" /> github.com/karthikraja46
            </a>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{profile.location}</span>
          </div>
        </div>

        <div className="animate-rise [animation-delay:150ms]">
          <PipelineConsole />
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 border-y border-[var(--color-border)] md:grid-cols-4">
        {[
          ["40%", "fewer false positives"],
          ["25%", "fewer release regressions"],
          ["15+", "REST endpoints automated"],
          ["CI/CD", "release feedback loop"],
        ].map(([value, label], index) => (
          <div key={label} className={`py-5 ${index > 0 ? "border-l border-[var(--color-border)] pl-5" : ""} ${index > 1 ? "border-t md:border-t-0" : ""}`}>
            <p className="text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">{value}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-text-faint)] sm:text-xs">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
