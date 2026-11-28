import { formatBirthday, getCharacterProfile, parseFightingStats } from "./profiles";

describe("getCharacterProfile", () => {
  it("returns the sheet of a character that has one", () => {
    expect(getCharacterProfile("379")).toMatchObject({ height: "1.65", blood: "B", birthday: "12-01" });
  });

  it("returns undefined without a character or without a sheet", () => {
    expect(getCharacterProfile(undefined)).toBeUndefined();
    expect(getCharacterProfile("no-such-character")).toBeUndefined();
  });
});

describe("parseFightingStats", () => {
  it("parses the five radar values", () => {
    expect(parseFightingStats("5,3,2,2,4")).toEqual([5, 3, 2, 2, 4]);
  });

  it("is empty when the character has no radar", () => {
    expect(parseFightingStats("")).toEqual([]);
    expect(parseFightingStats(undefined)).toEqual([]);
  });

  it.each(["5,3,2", "6,3,2,2,4", "0,3,2,2,4", "a,b,c,d,e"])("rejects %s naming the value", (stats) => {
    expect(() => parseFightingStats(stats)).toThrow(`invalid fighting stats "${stats}"`);
  });
});

describe("formatBirthday", () => {
  it("formats day and month in the locale", () => {
    expect(formatBirthday("12-01", "en")).toBe("December 1");
    expect(formatBirthday("12-01", "pt")).toBe("1 de dezembro");
  });

  it("keeps February 29", () => {
    expect(formatBirthday("02-29", "en")).toBe("February 29");
  });

  it("is undefined for an empty birthday", () => {
    expect(formatBirthday("", "en")).toBeUndefined();
  });
});
