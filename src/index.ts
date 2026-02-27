import { parsePart1, parsePart2 } from "./parser";
import { findCityByCep } from "./part1";
import { buildGraph, dijkstra } from "./part2";

const runPart1 = (filePath: string) => {
  console.log("Executando Parte 1...");
  try {
    const { ranges, targetCep } = parsePart1(filePath);
    const city = findCityByCep(ranges, targetCep);

    if (city) {
      console.log(`O CEP ${targetCep} pertence à cidade: ${city}`);
    } else {
      console.log(`O CEP ${targetCep} não foi encontrado em nenhuma cidade.`);
    }
  } catch (error) {
    console.error("Ocorreu um erro:", (error as Error).message);
  }
};

const runPart2 = (filePath: string) => {
  console.log("Executando Parte 2...");
  try {
    const { ranges, edges, originCep, destinationCep } = parsePart2(filePath);

    const originCity = findCityByCep(ranges, originCep);
    const destinationCity = findCityByCep(ranges, destinationCep);

    if (!originCity || !destinationCity) {
      console.error(
        "Não foi possível encontrar a cidade de origem ou destino para os CEPs fornecidos.",
      );
      return;
    }

    console.log(
      `Calculando a rota mais barata de ${originCity} para ${destinationCity}...`,
    );

    const graph = buildGraph(edges);
    const result = dijkstra(graph, originCity, destinationCity);

    if (result) {
      console.log(`Rota encontrada: ${result.path.join(" -> ")}`);
      console.log(`Custo total: ${result.totalCost.toFixed(2)}`);
    } else {
      console.log(
        `Não foi encontrada uma rota entre ${originCity} e ${destinationCity}.`,
      );
    }
  } catch (error) {
    console.error("Ocorreu um erro:", (error as Error).message);
  }
};

const filePath = process.argv[2];
const part = process.argv[3];

if (!filePath || !part) {
  console.log("Uso: pnpm run <part1|part2>");
  process.exit(1);
}

if (part === "1") {
  runPart1(filePath);
} else if (part === "2") {
  runPart2(filePath);
} else {
  console.log("Parte inválida. Escolha '1' ou '2'.");
  process.exit(1);
}
