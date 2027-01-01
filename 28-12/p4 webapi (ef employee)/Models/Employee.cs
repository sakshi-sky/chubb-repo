using System.ComponentModel.DataAnnotations;

namespace WebApiEfCoreEmployee.Models;

public class Employee
{
    public int Id { get; set; }

    [Required, StringLength(50, MinimumLength = 3)]
    public string Name { get; set; } = string.Empty;

    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string Department { get; set; } = string.Empty;

    [Range(15000, 500000)]
    public decimal Salary { get; set; }

    public DateTime JoinedOn { get; set; } = DateTime.Today;
}
