import * as fs from "fs";
import type { CityRange, Edge } from "./types";

type ParsedPart1 = {
  ranges: CityRange[];
  targetCep: number;
};

type ParsedPart2 = {
  ranges: CityRange[];
  edges: Edge[];
  originCep: number;
  destinationCep: number;
};

const readFileContent = (filePath: string): string[] => {
  if (!fs.existsSync(filePath)) {
    throw new Error(`O arquivo não foi encontrado em: ${filePath}`);
  }
  const content = fs.readFileSync(filePath, "utf-8");
  return content
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
};

const parseRangeLine = (line: string): CityRange => {
  const [name, start, end] = line.split(",");
  return { name, start: Number(start), end: Number(end) };
};

export const parsePart1 = (filePath: string): ParsedPart1 => {
  const lines = readFileContent(filePath);

  const separatorIndex = lines.indexOf("--");
  if (separatorIndex === -1) {
    throw new Error(
      "Formato de arquivo inválido: separador '--' não encontrado.",
    );
  }

  const ranges = lines.slice(0, separatorIndex).map(parseRangeLine);

  const targetCep = Number(lines[separatorIndex + 1]);

  if (isNaN(targetCep)) {
    throw new Error(
      "Formato de arquivo inválido: CEP alvo não encontrado ou inválido.",
    );
  }

  return { ranges, targetCep };
};

export const parsePart2 = (filePath: string): ParsedPart2 => {
  const lines = readFileContent(filePath);

  const firstSeparator = lines.indexOf("--");
  if (firstSeparator === -1) {
    throw new Error(
      "Formato inválido: primeiro separador '--' não encontrado.",
    );
  }

  const secondSeparator = lines.indexOf("--", firstSeparator + 1);
  if (secondSeparator === -1) {
    throw new Error("Formato inválido: segundo separador '--' não encontrado.");
  }

  const ranges = lines.slice(0, firstSeparator).map(parseRangeLine);

  const edges = lines.slice(firstSeparator + 1, secondSeparator).map((line) => {
    const [from, to, cost] = line.split(",");
    return { from, to, cost: Number(cost) };
  });

  const cepLine = lines[secondSeparator + 1];
  const [originCep, destinationCep] = cepLine.split(",").map(Number);

  if (isNaN(originCep) || isNaN(destinationCep)) {
    throw new Error(
      "Formato de arquivo inválido: CEPs de origem/destino não encontrados ou inválidos.",
    );
  }

  return { ranges, edges, originCep, destinationCep };
};
