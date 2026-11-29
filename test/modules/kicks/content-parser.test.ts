import { describe, expect, it } from "vitest";
import { ContentParser } from "@/modules/kicks/domain";

describe("ContentParser", () => {
  it("finds hashtags, lower-cased and unique, ignoring numbers-only and URL fragments", () => {
    expect(ContentParser.hashtags("#ARSCHE what a game #arsche #Tactics_2 #2024 a#b https://x.com/#frag")).toEqual(["arsche", "tactics_2"]);
  });

  it("finds hashtags in other scripts", () => {
    expect(ContentParser.hashtags("Gol! #ÉquipeDeFrance")).toEqual(["équipedefrance"]);
  });

  it("finds mentions, lower-cased and unique, not emails", () => {
    expect(ContentParser.mentions("@Ada and @ada, cc @tactics_lab. mail me: x@kickombo.com @ab")).toEqual(["ada", "tactics_lab"]);
  });
});
