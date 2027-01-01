using System.ComponentModel.DataAnnotations;

namespace WebApiProductOrder.Models;

public class Product
{
    public int Id { get; set; }

    [Required, StringLength(100, MinimumLength = 2)]
    public string Name { get; set; } = string.Empty;

    [Required]
    public string Category { get; set; } = string.Empty;

    [Range(1, 1000000)]
    public decimal Price { get; set; }

    [Range(0, 100000)]
    public int Stock { get; set; }

    // One product can have many orders
    public List<Order> Orders { get; set; } = new();
}
