import { describe, expect, it } from "vitest";
import { WORKS, findWorkBySlug, getFeaturedWorks } from "./works";

describe("WORKS", () => {
  it("日付の新しい順に並んでいる（/works 一覧の順）", () => {
    expect(WORKS.map((work) => work.slug)).toEqual([
      "hitokoto",
      "53st",
      "netfjix",
      "inorganiclikes",
      "vegetalism",
      "reversi"
    ]);
  });
});

describe("findWorkBySlug", () => {
  it("一覧にある slug の作品を返す", () => {
    expect(findWorkBySlug("reversi")?.title).toBe("reversi!");
  });

  it.each(["no-such-work", "reversi.json", "../reversi", "Reversi", ""])(
    "一覧と完全一致しない %j は undefined",
    (slug) => {
      expect(findWorkBySlug(slug)).toBeUndefined();
    }
  );
});

describe("getFeaturedWorks", () => {
  it("トップの注目 Works を hitokoto → netfjix → 53st の順で、表示どおりのタイトルで返す", () => {
    expect(getFeaturedWorks().map((work) => [work.slug, work.feature.title])).toEqual([
      ["hitokoto", "Twitter clone App."],
      ["netfjix", "Netflix clone App."],
      ["53st", "Refuse disposal support Line Bot."]
    ]);
  });
});
