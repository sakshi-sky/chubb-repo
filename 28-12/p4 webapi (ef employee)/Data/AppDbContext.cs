using Microsoft.EntityFrameworkCore;
using WebApiEfCoreEmployee.Models;

namespace WebApiEfCoreEmployee.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Employee> Employees { get; set; } = null!;
}
