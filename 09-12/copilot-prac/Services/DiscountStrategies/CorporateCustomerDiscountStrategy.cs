using OrderManagement.Models;

namespace OrderManagement.Services.DiscountStrategies;

public sealed class CorporateCustomerDiscountStrategy : PercentageDiscountStrategy
{
    public override CustomerType CustomerType => CustomerType.Corporate;
    public override decimal DiscountPercentage => 15m;
}
