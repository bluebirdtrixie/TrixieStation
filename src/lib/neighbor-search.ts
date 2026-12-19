import type { LocalizedText } from "@/types/catalog";

export interface NeighborSearchEntry {
  id: string;
  name: LocalizedText;
  alsoKnownAs?: LocalizedText[];
  alias?: string;
}

export function normalizeNeighborSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

export function filterNeighbors<T extends NeighborSearchEntry>(
  neighbors: readonly T[],
  query: string,
): T[] {
  const normalizedQuery = normalizeNeighborSearchText(query);
  if (!normalizedQuery) return [...neighbors];

  return neighbors
    .map((neighbor, index) => {
      const matchesName = Object.values(neighbor.name).some((name) =>
        normalizeNeighborSearchText(name).includes(normalizedQuery),
      );
      const matchesAlias =
        neighbor.alias !== undefined &&
        normalizeNeighborSearchText(neighbor.alias).includes(normalizedQuery)
          ? true
          : neighbor.alsoKnownAs?.some((alias) =>
              Object.values(alias).some((name) =>
                normalizeNeighborSearchText(name).includes(normalizedQuery),
              ),
            );

      return {
        neighbor,
        index,
        priority: matchesName ? 0 : matchesAlias ? 1 : null,
      };
    })
    .filter(
      (
        result,
      ): result is typeof result & {
        priority: number;
      } => result.priority !== null,
    )
    .sort((left, right) => left.priority - right.priority || left.index - right.index)
    .map(({ neighbor }) => neighbor);
}

export function getNeighborNameHighlight(
  name: string,
  query: string,
): { start: number; end: number } | null {
  const normalizedQuery = normalizeNeighborSearchText(query);
  if (!normalizedQuery) return null;

  let offset = 0;
  let normalizedName = "";
  const ranges: { start: number; end: number }[] = [];

  for (const character of name) {
    const start = offset;
    offset += character.length;
    const units = /\s/u.test(character)
      ? [" "]
      : Array.from(
          character
            .normalize("NFD")
            .replace(/\p{Diacritic}/gu, "")
            .toLocaleLowerCase(),
        );

    for (const unit of units) {
      if (unit === " " && normalizedName.endsWith(" ")) {
        ranges[ranges.length - 1].end = offset;
        continue;
      }

      normalizedName += unit;
      ranges.push({ start, end: offset });
    }
  }

  const matchIndex = normalizedName.indexOf(normalizedQuery);
  if (matchIndex === -1) return null;

  const startIndex = Array.from(normalizedName.slice(0, matchIndex)).length;
  const endIndex = startIndex + Array.from(normalizedQuery).length - 1;
  return { start: ranges[startIndex].start, end: ranges[endIndex].end };
}
