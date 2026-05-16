import {
  codeBlockOptions,
  codeOptions,
  densityOptions,
  headingOptions,
  imageOptions,
  linkOptions,
  listOptions,
  paletteOptions,
  quoteOptions,
  radiusOptions,
  tableOptions,
  fontOptions,
} from "./options";
import type { StylesMdPresetConfig, Template } from "./types";

const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const version = 1;
const zero = BigInt(0);
const sixtyTwo = BigInt(62);
const fields = [
  { bits: 3, max: 7 },
  { bits: 2, max: 3 },
  { bits: 5, max: 31 },
  { bits: 5, max: 31 },
  { bits: 5, max: 31 },
  { bits: 3, max: 7 },
  { bits: 3, max: 7 },
  { bits: 5, max: 31 },
  { bits: 3, max: 7 },
  { bits: 3, max: 7 },
  { bits: 3, max: 7 },
  { bits: 3, max: 7 },
  { bits: 3, max: 7 },
  { bits: 3, max: 7 },
  { bits: 3, max: 7 },
  { bits: 1, max: 1 },
];
const legacyFields = fields.filter((_, index) => index !== 1);
const templateOptions: Template[] = [
  "next",
  "vite",
  "tanstack-start",
  "react-router",
];
const templateOptionItems = templateOptions.map((id) => ({ id }));

export function encodePreset(config: StylesMdPresetConfig): string {
  const values = [
    version,
    indexOf(templateOptionItems, config.template),
    indexOf(paletteOptions, config.palette),
    indexOf(fontOptions, config.bodyFont),
    indexOf(fontOptions, config.headingFont),
    indexOf(radiusOptions, config.radius),
    indexOf(densityOptions, config.density),
    indexOf(codeOptions, config.code),
    indexOf(headingOptions, config.headings),
    indexOf(linkOptions, config.links),
    indexOf(listOptions, config.lists),
    indexOf(quoteOptions, config.quotes),
    indexOf(tableOptions, config.tables),
    indexOf(imageOptions, config.images),
    indexOf(codeBlockOptions, config.codeBlock),
    config.mode === "tailwind-v4" ? 1 : 0,
  ];

  let packed = zero;
  values.forEach((value, index) => {
    const field = fields[index];

    if (!field || value > field.max) {
      throw new Error(`Preset option out of range at index ${index}: ${value}`);
    }

    packed = (packed << BigInt(field.bits)) | BigInt(value);
  });

  return toBase62(packed);
}

export function decodePreset(code: string): StylesMdPresetConfig | null {
  return decodeCurrentPreset(code) ?? decodeLegacyPreset(code);
}

function decodeCurrentPreset(code: string): StylesMdPresetConfig | null {
  const values = unpackFields(code, fields);

  if (!values || values[0] !== version) {
    return null;
  }

  const template = templateOptions[values[1]];
  const palette = paletteOptions[values[2]]?.id;
  const bodyFont = fontOptions[values[3]]?.id;
  const headingFont = fontOptions[values[4]]?.id;
  const radius = radiusOptions[values[5]]?.id;
  const density = densityOptions[values[6]]?.id;
  const codeTheme = codeOptions[values[7]]?.id;
  const headings = headingOptions[values[8]]?.id;
  const links = linkOptions[values[9]]?.id;
  const lists = listOptions[values[10]]?.id;
  const quotes = quoteOptions[values[11]]?.id;
  const tables = tableOptions[values[12]]?.id;
  const images = imageOptions[values[13]]?.id;
  const codeBlock = codeBlockOptions[values[14]]?.id;
  const mode =
    values[15] === 1 ? "tailwind-v4" : values[15] === 0 ? "css" : null;

  if (
    !template ||
    !palette ||
    !bodyFont ||
    !headingFont ||
    !radius ||
    !density ||
    !codeTheme ||
    !headings ||
    !links ||
    !lists ||
    !quotes ||
    !tables ||
    !images ||
    !codeBlock ||
    !mode
  ) {
    return null;
  }

  return {
    version,
    template,
    palette,
    bodyFont,
    headingFont,
    radius,
    density,
    code: codeTheme,
    headings,
    links,
    lists,
    quotes,
    tables,
    images,
    codeBlock,
    mode,
  };
}

function decodeLegacyPreset(code: string): StylesMdPresetConfig | null {
  const values = unpackFields(code, legacyFields);

  if (!values || values[0] !== version) {
    return null;
  }

  const palette = paletteOptions[values[1]]?.id;
  const bodyFont = fontOptions[values[2]]?.id;
  const headingFont = fontOptions[values[3]]?.id;
  const radius = radiusOptions[values[4]]?.id;
  const density = densityOptions[values[5]]?.id;
  const codeTheme = codeOptions[values[6]]?.id;
  const headings = headingOptions[values[7]]?.id;
  const links = linkOptions[values[8]]?.id;
  const lists = listOptions[values[9]]?.id;
  const quotes = quoteOptions[values[10]]?.id;
  const tables = tableOptions[values[11]]?.id;
  const images = imageOptions[values[12]]?.id;
  const codeBlock = codeBlockOptions[values[13]]?.id;
  const mode = values[14] === 1 ? "tailwind-v4" : values[14] === 0 ? "css" : null;

  if (
    !palette ||
    !bodyFont ||
    !headingFont ||
    !radius ||
    !density ||
    !codeTheme ||
    !headings ||
    !links ||
    !lists ||
    !quotes ||
    !tables ||
    !images ||
    !codeBlock ||
    !mode
  ) {
    return null;
  }

  return {
    version,
    template: "next",
    palette,
    bodyFont,
    headingFont,
    radius,
    density,
    code: codeTheme,
    headings,
    links,
    lists,
    quotes,
    tables,
    images,
    codeBlock,
    mode,
  };
}

function unpackFields(code: string, fieldSet: typeof fields) {
  try {
    let packed = fromBase62(code);
    const values: number[] = [];

    for (let index = fieldSet.length - 1; index >= 0; index -= 1) {
      const field = fieldSet[index];
      const mask = (BigInt(1) << BigInt(field.bits)) - BigInt(1);
      values.unshift(Number(packed & mask));
      packed >>= BigInt(field.bits);
    }

    return packed === zero ? values : null;
  } catch {
    return null;
  }
}

function toBase62(value: bigint) {
  if (value === zero) {
    return "0";
  }

  let current = value;
  let output = "";

  while (current > zero) {
    output = alphabet[Number(current % sixtyTwo)] + output;
    current /= sixtyTwo;
  }

  return output;
}

function fromBase62(value: string) {
  let output = zero;

  for (const char of value) {
    const digit = alphabet.indexOf(char);

    if (digit === -1) {
      throw new Error(`Invalid preset character: ${char}`);
    }

    output = output * sixtyTwo + BigInt(digit);
  }

  return output;
}

function indexOf(items: Array<{ id: string }>, id: string) {
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    throw new Error(`Unknown preset option: ${id}`);
  }

  return index;
}
