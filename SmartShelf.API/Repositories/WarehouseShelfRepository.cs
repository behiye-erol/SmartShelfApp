using Microsoft.EntityFrameworkCore;
using SmartShelf.API.Data;
using SmartShelf.API.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SmartShelf.API.Repositories
{
    public class WarehouseShelfRepository : IWarehouseShelfRepository
    {
        private readonly AppDbContext _context;

        public WarehouseShelfRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<(List<WarehouseShelf> Data, int TotalCount)> GetByCompanyPagedAsync(string companyId, int page, int pageSize, string? search, string? zone)
        {
            var query = _context.WarehouseShelves.Where(x => x.CompanyId == companyId && !x.IsDeleted);

            if (!string.IsNullOrEmpty(search))
                query = query.Where(x => x.ShelfCode.Contains(search) || x.ShelfName.Contains(search));

            if (!string.IsNullOrEmpty(zone))
                query = query.Where(x => x.ZoneType == zone);

            var totalCount = await query.CountAsync();
            var data = await query
                .OrderByDescending(x => x.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            return (data, totalCount);
        }

        public async Task<WarehouseShelf?> GetByIdAsync(Guid id)
        {
            return await _context.WarehouseShelves.FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted);
        }

        public async Task AddAsync(WarehouseShelf shelf)
        {
            await _context.WarehouseShelves.AddAsync(shelf);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(WarehouseShelf shelf)
        {
            _context.Entry(shelf).State = EntityState.Modified;
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(WarehouseShelf shelf)
        {
            shelf.IsDeleted = true;
            _context.Entry(shelf).State = EntityState.Modified;
            await _context.SaveChangesAsync();
        }
    }
}