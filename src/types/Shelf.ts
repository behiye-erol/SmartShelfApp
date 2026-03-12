export interface Shelf {
  id: string
  companyId: string
  shelfCode: string
  shelfName: string
  zoneType: string
  capacity: number
  currentOccupancy: number
  isActive: boolean
}