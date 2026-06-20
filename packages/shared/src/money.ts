export const ASSET_SCALE = {
  COP: 2,
  STABLECOIN: 6
} as const;

export type Asset = keyof typeof ASSET_SCALE;

export interface Money {
  readonly asset: Asset;
  readonly minorUnits: bigint;
}

const DECIMAL_INPUT_PATTERN = /^(0|[1-9]\d*)(\.\d+)?$/;

export function isAsset(value: unknown): value is Asset {
  return typeof value === "string" && value in ASSET_SCALE;
}

export function createMoney(asset: Asset, minorUnits: bigint): Money {
  return Object.freeze({ asset, minorUnits });
}

export function parseMoney(asset: Asset, decimalAmount: string): Money {
  if (!DECIMAL_INPUT_PATTERN.test(decimalAmount)) {
    throw new Error(
      `Invalid ${asset} amount "${decimalAmount}". Use a non-negative decimal string.`
    );
  }

  const scale = ASSET_SCALE[asset];
  const [wholePart, optionalFractionalPart] = decimalAmount.split(".");

  if (wholePart === undefined) {
    throw new Error(`Invalid ${asset} amount "${decimalAmount}".`);
  }

  const fractionalPart = optionalFractionalPart ?? "";

  if (fractionalPart.length > scale) {
    throw new Error(
      `${asset} supports at most ${scale} decimal places; received ${fractionalPart.length}.`
    );
  }

  const paddedFraction = fractionalPart.padEnd(scale, "0");
  const factor = 10n ** BigInt(scale);
  const minorUnits =
    BigInt(wholePart) * factor + BigInt(paddedFraction || "0");

  return createMoney(asset, minorUnits);
}

export function formatMoney(money: Money): string {
  const scale = ASSET_SCALE[money.asset];
  const factor = 10n ** BigInt(scale);
  const sign = money.minorUnits < 0n ? "-" : "";
  const absoluteMinorUnits =
    money.minorUnits < 0n ? -money.minorUnits : money.minorUnits;
  const wholePart = absoluteMinorUnits / factor;
  const fractionalPart = (absoluteMinorUnits % factor)
    .toString()
    .padStart(scale, "0");

  return `${sign}${wholePart}.${fractionalPart}`;
}

export function addMoney(left: Money, right: Money): Money {
  assertSameAsset(left, right);
  return createMoney(left.asset, left.minorUnits + right.minorUnits);
}

export function subtractMoney(left: Money, right: Money): Money {
  assertSameAsset(left, right);
  return createMoney(left.asset, left.minorUnits - right.minorUnits);
}

function assertSameAsset(left: Money, right: Money): void {
  if (left.asset !== right.asset) {
    throw new Error(
      `Cannot operate on different assets: ${left.asset} and ${right.asset}.`
    );
  }
}
