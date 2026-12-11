using OrderManagement.Models;

namespace OrderManagement.Services.DiscountStrategies;

public sealed class RegularCustomerDiscountStrategy : PercentageDiscountStrategy
{
    public override CustomerType CustomerType => CustomerType.Regular;
    public override decimal DiscountPercentage => 0m;
}
