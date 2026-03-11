using SmartShelf.API.Entities;
using SmartShelf.API.Repositories;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace SmartShelf.API.Managers
{
    public class WarehouseShelfManager
    {
        private readonly IWarehouseShelfRepository _repository;

        public WarehouseShelfManager(IWarehouseShelfRepository repository)
        {
            _repository = repository;
        }

        public async Task<(List<WarehouseShelf> Data, int TotalCount)> GetByCompanyAsync(string companyId, int page, int pageSize, string? search, string? zone)
        {
            return await _repository.GetByCompanyPagedAsync(companyId, page, pageSize, search, zone);
        }

        public async Task<WarehouseShelf?> GetByIdAsync(Guid id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task CreateAsync(WarehouseShelf shelf)
        {
            shelf.Id = Guid.NewGuid();
            shelf.CreatedAt = DateTime.Now;
            shelf.IsActive = true;
            shelf.IsDeleted = false;
            await _repository.AddAsync(shelf);
        }

        public async Task UpdateAsync(WarehouseShelf shelf)
        {
            shelf.UpdatedAt = DateTime.Now;
            await _repository.UpdateAsync(shelf);
        }

        public async Task DeleteAsync(WarehouseShelf shelf)
        {
            await _repository.DeleteAsync(shelf);
        }
    }
}