import { describe, expect, it } from "vitest";

import { loadChangelog, releaseFromText, sortReleases, type ChangelogRelease } from "./changelog";

const TEXT = ["KINGTUBE DESKTOP CHANGE LOG", "VERSION: 0.1.0", "DATE: 2026-12-14", "STATUS: RELEASE", "", "ABOUT", "A client.", "", "MUSIC", "- Faster.", "- Better.", "", "FIXES", "- Fixed it."].join("\n");

const release = (version: string, date: string | null): ChangelogRelease => ({ version, date, sections: [] });

describe("changelog", () => {
  it("reads a release's version, date and sections, without its About text", () => {
    expect(releaseFromText("../v0.1.0.txt", TEXT)).toEqual({
      version: "0.1.0",
      date: "2026-12-14",
      sections: [
        { title: "MUSIC", items: ["Faster.", "Better."] },
        { title: "FIXES", items: ["Fixed it."] },
      ],
    });
  });

  it("falls back to the file's name for the version", () => {
    expect(releaseFromText("../../changelog/v0.1.0.txt", "MUSIC\n- Faster.").version).toBe("0.1.0");
  });

  it("puts the newest first", () => {
    const sorted = sortReleases([release("0.1.0", "2026-12-14")]);
    expect(sorted.map((item) => item.version)).toEqual(["0.1.0"]);
  });

  it("bundles the real changelog files", async () => {
    const releases = await loadChangelog();
    expect(releases.length).toBeGreaterThanOrEqual(1);
    expect(releases.map((item) => item.version)).toContain("0.1.0");
    expect(releases.every((item) => item.sections.length > 0)).toBe(true);
  });
});
