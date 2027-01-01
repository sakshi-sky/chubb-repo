using Microsoft.EntityFrameworkCore;
using WebApiEmployeeDec29.Models;

namespace WebApiEmployeeDec29.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Employee> Employees { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Starting data, added to the table by the migration
        modelBuilder.Entity<Employee>().HasData(
            new Employee { Id = 1, Name = "Rahul Sharma", Email = "rahul.sharma@example.com", Department = "IT", Designation = "Software Engineer", Salary = 62000, City = "Pune" },
            new Employee { Id = 2, Name = "Priya Singh", Email = "priya.singh@example.com", Department = "HR", Designation = "HR Executive", Salary = 45000, City = "Delhi" },
            new Employee { Id = 3, Name = "Amit Verma", Email = "amit.verma@example.com", Department = "Finance", Designation = "Accountant", Salary = 52000, City = "Jaipur" },
            new Employee { Id = 4, Name = "Sneha Patil", Email = "sneha.patil@example.com", Department = "IT", Designation = "Tester", Salary = 48000, City = "Mumbai" },
            new Employee { Id = 5, Name = "Karthik Reddy", Email = "karthik.reddy@example.com", Department = "Sales", Designation = "Sales Manager", Salary = 70000, City = "Hyderabad" },
            new Employee { Id = 6, Name = "Anjali Nair", Email = "anjali.nair@example.com", Department = "Finance", Designation = "Finance Analyst", Salary = 58000, City = "Kochi" },
            new Employee { Id = 7, Name = "Vikram Joshi", Email = "vikram.joshi@example.com", Department = "IT", Designation = "Team Lead", Salary = 95000, City = "Bengaluru" },
            new Employee { Id = 8, Name = "Meera Iyer", Email = "meera.iyer@example.com", Department = "Sales", Designation = "Sales Executive", Salary = 40000, City = "Chennai" }
        );
    }
}
