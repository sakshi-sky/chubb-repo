using OrderManagement.Models;

namespace OrderManagement.Services.DiscountStrategies;

public abstract class PercentageDiscountStrategy : IDiscountStrategy
{
    public abstract CustomerType CustomerType { get; }
    public abstract decimal DiscountPercentage { get; }

    public decimal CalculateDiscount(decimal subtotal) =>
        decimal.Round(subtotal / 100m * DiscountPercentage, 2, MidpointRounding.AwayFromZero);
}
