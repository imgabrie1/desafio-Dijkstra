import type { CityRange } from "./types";

/**
 * Encontra o nome da cidade que corresponde a um determinado CEP.
 *
 * @param ranges - Uma lista de cidades com seus respectivos intervalos de CEP.
 * @param cep - O CEP que queremos encontrar.
 * @returns O nome da cidade se o CEP for encontrado, ou null caso contrário.
 */
export const findCityByCep = (
  ranges: CityRange[],
  cep: number,
): string | null => {
  const foundRange = ranges.find(
    (range) => cep >= range.start && cep <= range.end,
  );

  return foundRange ? foundRange.name : null;
};
