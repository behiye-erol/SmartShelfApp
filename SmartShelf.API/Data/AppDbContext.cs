using Microsoft.EntityFrameworkCore;
using SmartShelf.API.Entities;

namespace SmartShelf.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<WarehouseShelf> WarehouseShelves { get; set; }
    }
}