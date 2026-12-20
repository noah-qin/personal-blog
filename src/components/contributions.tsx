export function Contributions({ expanded = false }: { expanded?: boolean }) {
  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold tracking-tight">
        Open Source Contributions
      </h2>
      <div className="divide-y divide-border border-y border-border text-[0.9375rem]/relaxed text-muted [&_a]:text-link [&_a:hover]:underline [&_a]:underline-offset-4">
        <div className="grid items-baseline gap-2 py-5 sm:grid-cols-[12rem_1fr]">
          <h3 className="font-semibold">
            <a href="https://github.com/Homebrew/BrewUI/pull/293">
              Homebrew / BrewUI ↗
            </a>
          </h3>
          <div className="space-y-3">
            <p>
              I fixed a bug in BrewUI so upgrades keep the original Homebrew
              tap, even when another tap has a package with the same name.
            </p>
            {expanded && (
              <p>
                The fix covers both individual and bulk upgrades. I also
                adjusted the minimum window size and made it easier to report
                issues.{" "}
                <a href="https://github.com/Homebrew/BrewUI/pull/293">
                  BrewUI #293
                </a>
              </p>
            )}
          </div>
        </div>
        <div className="grid items-baseline gap-2 py-5 sm:grid-cols-[12rem_1fr]">
          <h3 className="font-semibold">
            <a href="https://github.com/tw93/Mole/pull/533">tw93 / Mole ↗</a>
          </h3>
          {expanded ? (
            <div className="space-y-3">
              <p>
                I added JSON output to the{" "}
                <a href="https://github.com/tw93/Mole/pull/529">
                  system status
                </a>{" "}
                and{" "}
                <a href="https://github.com/tw93/Mole/pull/533">
                  disk analysis
                </a>{" "}
                commands, then fixed a{" "}
                <a href="https://github.com/tw93/Mole/pull/532">
                  missing network speed reading
                </a>{" "}
                in single snapshots.
              </p>
              <p>
                During log cleanup, Mole spent over eight minutes repeatedly
                scanning a directory with about 390,000 files. I{" "}
                <a href="https://github.com/tw93/Mole/pull/496">
                  combined the scans and added a progress indicator
                </a>
                .
              </p>
              <p>
                As of December 20, 2026, Mole had merged{" "}
                <a href="https://github.com/tw93/Mole/pulls?q=is%3Apr+author%3Anoah-qin+is%3Amerged">
                  14 of my pull requests
                </a>
                .
              </p>
            </div>
          ) : (
            <p>
              I added JSON output to Mole’s disk analyzer so scripts and Mac
              apps can read the results directly.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
