namespace OrderManagement.Models;

public class Order
{
    public int OrderID { get; init; }
    public required string CustomerName { get; init; }
    public required string ProductName { get; init; }
    public int Quantity { get; init; }
    public decimal UnitPrice { get; init; }
    public CustomerType CustomerType { get; init; }
    public decimal DiscountPercentage { get; init; }
    public decimal DiscountAmount { get; init; }
    public OrderStatus Status { get; internal set; } = OrderStatus.Pending;

    public decimal Subtotal => decimal.Round(Quantity * UnitPrice, 2, MidpointRounding.AwayFromZero);
    public decimal Total => Subtotal - DiscountAmount;
}
