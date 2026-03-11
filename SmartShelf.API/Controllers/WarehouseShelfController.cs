using Microsoft.AspNetCore.Mvc;
using SmartShelf.API.Entities;
using SmartShelf.API.Managers;
using System;
using System.Threading.Tasks;

namespace SmartShelf.API.Controllers
{
    [ApiController]
    [Route("api/shelf")]
    public class WarehouseShelfController : ControllerBase
    {
        private readonly WarehouseShelfManager _manager;

        public WarehouseShelfController(WarehouseShelfManager manager)
        {
            _manager = manager;
        }

        [HttpGet("list")]
        public async Task<IActionResult> GetList([FromQuery] string companyId, [FromQuery] int page = 1, [FromQuery] int pageSize = 25, [FromQuery] string? search = null, [FromQuery] string? zone = null)
        {
            if (string.IsNullOrEmpty(companyId)) return BadRequest("CompanyId zorunludur.");

            var (data, totalCount) = await _manager.GetByCompanyAsync(companyId, page, pageSize, search, zone);

            return Ok(new
            {
                Success = true,
                Data = data,
                TotalCount = totalCount,
                Page = page,
                PageSize = pageSize,
                TotalPages = (int)Math.Ceiling((double)totalCount / pageSize)
            });
        }

        [HttpPost("create")]
        public async Task<IActionResult> Create([FromBody] WarehouseShelf shelf)
        {
            if (string.IsNullOrEmpty(shelf.CompanyId)) return BadRequest("CompanyId gereklidir.");
            await _manager.CreateAsync(shelf);
            return Ok(shelf);
        }

        [HttpPost("update")]
        public async Task<IActionResult> Update([FromBody] WarehouseShelf shelf)
        {
            var existing = await _manager.GetByIdAsync(shelf.Id);
            if (existing == null) return NotFound();
            if (existing.CompanyId != shelf.CompanyId) return Forbid();

            await _manager.UpdateAsync(shelf);
            return Ok(new { Message = "Güncellendi" });
        }

        [HttpPost("delete")]
        public async Task<IActionResult> Delete([FromBody] Guid id, [FromQuery] string companyId)
        {
            var existing = await _manager.GetByIdAsync(id);
            if (existing == null) return NotFound();
            if (existing.CompanyId != companyId) return Forbid();

            await _manager.DeleteAsync(existing);
            return Ok(new { Message = "Silindi" });
        }
    }
}