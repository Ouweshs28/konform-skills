export const prices: Record<string, number> = { lagoon: 5200, garden: 4100 };
export const escapePackage = 48900;

export function total({ room, arrival, departure }: { room: string; arrival: string; departure: string }): number {
  if (room === 'escape') return escapePackage;
  const nights = (Date.parse(departure) - Date.parse(arrival)) / 86_400_000;
  return nights * prices[room];
}
