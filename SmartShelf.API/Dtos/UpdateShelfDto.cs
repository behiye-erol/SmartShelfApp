namespace SmartShelf.API.Dtos
{
    public class UpdateShelfDto
    {
        public Guid Id { get; set; }
        public string CompanyId { get; set; }
        public string ShelfCode { get; set; }
        public string ShelfName { get; set; }
        public string ZoneType { get; set; }
        public decimal Capacity { get; set; }
        public decimal CurrentOccupancy { get; set; }
    }
}