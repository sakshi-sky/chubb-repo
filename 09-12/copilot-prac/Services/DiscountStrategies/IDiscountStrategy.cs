using OrderManagement.Models;

namespace OrderManagement.Services.DiscountStrategies;

public interface IDiscountStrategy
{
    CustomerType CustomerType { get; }
    decimal DiscountPercentage { get; }
    decimal CalculateDiscount(decimal subtotal);
}
