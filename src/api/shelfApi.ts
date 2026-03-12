// api/shelfApi.ts
import type { Shelf } from "../types/Shelf";


export const fetchShelves = async (
  page: number,
  pageSize: number,
  search?: string,
  zoneType?: string
): Promise<{ data: Shelf[]; total: number }> => {
  // Dummy veri
  const dummyData: Shelf[] = Array.from({ length: 50 }).map((_, idx) => ({
    id: `${idx + 1}`,
    companyId: "COMP001",
    shelfCode: `SH${idx + 1}`,
    shelfName: `Raf ${idx + 1}`,
    zoneType: idx % 2 === 0 ? "Zone A" : "Zone B",
    capacity: 100,
    currentOccupancy: Math.floor(Math.random() * 100),
    isActive: idx % 3 !== 0,
  }));

  let filtered = dummyData;
  if (search) {
    filtered = filtered.filter(
      (s) =>
        s.shelfCode.toLowerCase().includes(search.toLowerCase()) ||
        s.shelfName.toLowerCase().includes(search.toLowerCase())
    );
  }
  if (zoneType) {
    filtered = filtered.filter((s) => s.zoneType === zoneType);
  }

  const start = (page - 1) * pageSize;
  const paged = filtered.slice(start, start + pageSize);

  return { data: paged, total: filtered.length };
};