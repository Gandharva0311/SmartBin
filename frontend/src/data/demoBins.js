// Demo records only. These are not verified public dustbin locations.
export const demoBins = [
  { id: "SB-001", name: "Cubbon Park – East Gate", category: "Recyclable", fill: 32, status: "Available", lat: 12.9763, lng: 77.5929, updated: "2 min ago" },
  { id: "SB-002", name: "MG Road Metro Exit", category: "General", fill: 78, status: "Almost full", lat: 12.9757, lng: 77.6068, updated: "4 min ago" },
  { id: "SB-003", name: "Vidhana Soudha – South", category: "Organic", fill: 94, status: "Full", lat: 12.9797, lng: 77.5907, updated: "1 min ago" },
  { id: "SB-004", name: "Church Street Junction", category: "Recyclable", fill: 46, status: "Available", lat: 12.9752, lng: 77.6041, updated: "3 min ago" },
  { id: "SB-005", name: "Commercial Street", category: "General", fill: 88, status: "Full", lat: 12.9822, lng: 77.6082, updated: "8 min ago" },
  { id: "SB-006", name: "Lalbagh North Gate", category: "Organic", fill: 21, status: "Available", lat: 12.9507, lng: 77.5848, updated: "5 min ago" },
];

export function statusForFill(fill) {
  if (fill >= 90) return "Full";
  if (fill >= 75) return "Almost full";
  return "Available";
}
