using SmartShelf.API.Entities;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace SmartShelf.API.Repositories
{
    public interface IWarehouseShelfRepository
    {
        Task<(List<WarehouseShelf> Data, int TotalCount)> GetByCompanyPagedAsync(string companyId, int page, int pageSize, string? search, string? zone);
        Task<WarehouseShelf?> GetByIdAsync(Guid id);
        Task AddAsync(WarehouseShelf shelf);
        Task UpdateAsync(WarehouseShelf shelf);
        Task DeleteAsync(WarehouseShelf shelf);
    }
}