using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace WebApiProductOrder.Models;

public class Order
{
    public int Id { get; set; }

    public DateTime OrderDate { get; set; } = DateTime.Today;

    [Range(1, 1000)]
    public int Quantity { get; set; }

    // Calculated by the controller: product price x quantity
    public decimal TotalAmount { get; set; }

    // Foreign key: every order belongs to one product
    public int ProductId { get; set; }

    // Hidden in the JSON so the Product -> Orders -> Product loop does not repeat
    [JsonIgnore]
    public Product? Product { get; set; }
}
