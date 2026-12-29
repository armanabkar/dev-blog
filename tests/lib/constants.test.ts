import { describe, expect, it } from "vitest";
import {
  CATEGORIES,
  GITHUB_REPOSITORY,
  HOME_OG_IMAGE_URL,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/constants";

describe("constants", () => {
  it("defines the site metadata used across pages", () => {
    expect(SITE_TITLE).toBe("Scriptum");
    expect(() => new URL(SITE_URL)).not.toThrow();
    expect(GITHUB_REPOSITORY).toMatch(/^https:\/\/github\.com\//);
    expect(HOME_OG_IMAGE_URL.startsWith("/")).toBe(true);
  });

  it("lists the categories shown on the home page", () => {
    expect(CATEGORIES).toEqual(["JavaScript", "Swift"]);
  });
});
