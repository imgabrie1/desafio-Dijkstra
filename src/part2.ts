import { Edge, Graph } from "./types";

export const buildGraph = (edges: Edge[]): Graph => {
  return edges.reduce((graph, edge) => {
    if (!graph[edge.from]) {
      graph[edge.from] = [];
    }
    graph[edge.from].push({ to: edge.to, cost: edge.cost });
    return graph;
  }, {} as Graph);
};

export const dijkstra = (
  graph: Graph,
  start: string,
  end: string,
): { path: string[]; totalCost: number } | null => {
  const distances: { [key: string]: number } = {};
  const previous: { [key: string]: string | null } = {};
  const unvisited = new Set(Object.keys(graph));

  for (const city in graph) {
    distances[city] = Infinity;
    previous[city] = null;
  }
  distances[start] = 0;

  while (unvisited.size > 0) {
    const currentNode = Array.from(unvisited).reduce(
      (minNode, city) => {
        if (minNode === null || distances[city] < distances[minNode]) {
          return city;
        }
        return minNode;
      },
      null as string | null,
    );
    if (currentNode === null || currentNode === end) {
      break;
    }

    const neighbors = graph[currentNode] || [];
    for (const neighbor of neighbors) {
      const newDistance = distances[currentNode] + neighbor.cost;

      if (newDistance < (distances[neighbor.to] ?? Infinity)) {
        distances[neighbor.to] = newDistance;
        previous[neighbor.to] = currentNode;

        if (!unvisited.has(neighbor.to)) {
          unvisited.add(neighbor.to);
        }
      }
    }

    unvisited.delete(currentNode);
  }

  if (distances[end] === undefined || distances[end] === Infinity) {
    return null;
  }

  const path: string[] = [];
  let current: string | null = end;
  while (current) {
    path.unshift(current);
    current = previous[current];
  }

  return {
    path,
    totalCost: distances[end],
  };
};
