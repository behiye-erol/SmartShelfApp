using Microsoft.EntityFrameworkCore;
using SmartShelf.API.Data;
using SmartShelf.API.Repositories;
using SmartShelf.API.Managers;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// CORS policy ekle
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173")
                  .AllowAnyMethod()
                  .AllowAnyHeader();
        });
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddScoped<IWarehouseShelfRepository, WarehouseShelfRepository>();
builder.Services.AddScoped<WarehouseShelfManager>();

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();

app.UseHttpsRedirection();

// CORS middleware'i burada
app.UseCors("AllowReact");

app.UseAuthorization();

app.MapControllers();

app.Run();