import {
  addMoney,
  createMoney,
  formatMoney,
  isAsset,
  parseMoney,
  subtractMoney
} from "./money";

describe("JavaScript number demonstration", () => {
  it("shows why binary floating-point is unsafe for authoritative decimal money", () => {
    expect(0.1 + 0.2).not.toBe(0.3);
    expect(0.1 + 0.2).toBe(0.30000000000000004);
  });
});

describe("parseMoney", () => {
  it("converts COP to integer minor units", () => {
    expect(parseMoney("COP", "120000.50")).toEqual({
      asset: "COP",
      minorUnits: 12_000_050n
    });
  });

  it("converts a six-decimal stablecoin amount to minor units", () => {
    expect(parseMoney("STABLECOIN", "30.420001")).toEqual({
      asset: "STABLECOIN",
      minorUnits: 30_420_001n
    });
  });

  it("pads a shorter fractional part without rounding", () => {
    expect(parseMoney("STABLECOIN", "1.5").minorUnits).toBe(1_500_000n);
  });

  it("rejects excess precision instead of silently rounding", () => {
    expect(() => parseMoney("COP", "10.001")).toThrow(
      "COP supports at most 2 decimal places"
    );
  });

  it.each(["-1", "1e3", "COP 10", "1,000", "", ".5"])(
    "rejects the invalid input %p",
    (input) => {
      expect(() => parseMoney("COP", input)).toThrow("Invalid COP amount");
    }
  );
});

describe("formatMoney", () => {
  it("formats minor units using the asset scale", () => {
    expect(formatMoney(createMoney("COP", 12_000_050n))).toBe("120000.50");
    expect(formatMoney(createMoney("STABLECOIN", 30_420_001n))).toBe(
      "30.420001"
    );
  });

  it("formats negative results without losing precision", () => {
    expect(formatMoney(createMoney("COP", -150n))).toBe("-1.50");
  });
});

describe("money arithmetic", () => {
  it("adds amounts of the same asset", () => {
    const result = addMoney(
      parseMoney("STABLECOIN", "0.1"),
      parseMoney("STABLECOIN", "0.2")
    );

    expect(formatMoney(result)).toBe("0.300000");
  });

  it("subtracts amounts of the same asset", () => {
    const result = subtractMoney(
      parseMoney("COP", "100.00"),
      parseMoney("COP", "25.50")
    );

    expect(formatMoney(result)).toBe("74.50");
  });

  it("rejects arithmetic between different assets", () => {
    expect(() =>
      addMoney(parseMoney("COP", "1.00"), parseMoney("STABLECOIN", "1"))
    ).toThrow("Cannot operate on different assets");
  });
});

describe("isAsset", () => {
  it("performs runtime validation for untrusted values", () => {
    expect(isAsset("COP")).toBe(true);
    expect(isAsset("STABLECOIN")).toBe(true);
    expect(isAsset("USD")).toBe(false);
    expect(isAsset(123)).toBe(false);
  });
});
