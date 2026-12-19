export function searchPlayers(players, query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return [];

  return players.filter((player) =>
    player.name.toLowerCase().includes(normalizedQuery),
  );
}
