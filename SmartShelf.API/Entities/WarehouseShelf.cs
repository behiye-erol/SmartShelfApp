namespace SmartShelf.API.Entities
{
    public class WarehouseShelf
    {
        public Guid Id { get; set; }
        public string CompanyId { get; set; }
        public string ShelfCode { get; set; }
        public string ShelfName { get; set; }
        public string ZoneType { get; set; }
        public decimal Capacity { get; set; }
        public decimal CurrentOccupancy { get; set; }
        public bool IsActive { get; set; }
        public bool IsDeleted { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public string? CreatedBy { get; set; }
    }
}