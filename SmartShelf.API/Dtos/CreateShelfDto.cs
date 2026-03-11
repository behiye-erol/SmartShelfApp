namespace SmartShelf.API.Dtos
{
    public class CreateShelfDto
    {
        public string CompanyId { get; set; }
        public string ShelfCode { get; set; }
        public string ShelfName { get; set; }
        public string ZoneType { get; set; }
        public decimal Capacity { get; set; }
        public decimal CurrentOccupancy { get; set; }
        public string? CreatedBy { get; set; }
    }
}