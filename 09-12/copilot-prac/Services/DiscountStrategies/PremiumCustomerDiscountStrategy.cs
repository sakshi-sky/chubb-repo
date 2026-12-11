using OrderManagement.Models;

namespace OrderManagement.Services.DiscountStrategies;

public sealed class PremiumCustomerDiscountStrategy : PercentageDiscountStrategy
{
    public override CustomerType CustomerType => CustomerType.Premium;
    public override decimal DiscountPercentage => 10m;
}
