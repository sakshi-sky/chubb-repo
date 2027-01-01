using System.ComponentModel.DataAnnotations;

namespace ProductAPI.Models;

public class Product
{
    public int Id { get; set; }

    [Required]
    [StringLength(200)]
    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    [Required]
    [StringLength(100)]
    public string Category { get; set; } = string.Empty;

    [Range(typeof(decimal), "0.01", "1000000", ErrorMessage = "Price must be greater than 0")]
    public decimal Price { get; set; }

    [Range(0, int.MaxValue, ErrorMessage = "Stock must be zero or greater")]
    public int Stock { get; set; }

    [Required]
    [Url(ErrorMessage = "Thumbnail must be a valid image URL")]
    public string Thumbnail { get; set; } = string.Empty;
}
