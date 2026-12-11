using System.Diagnostics.CodeAnalysis;
using OrderManagement.Models;
using OrderManagement.Services.DiscountStrategies;

namespace OrderManagement.Services;

public class OrderService
{
    private readonly List<Order> orders = new();
    private readonly IReadOnlyDictionary<CustomerType, IDiscountStrategy> discountStrategies;
    private int nextOrderId = 1;

    public OrderService(IEnumerable<IDiscountStrategy> discountStrategies)
    {
        this.discountStrategies = discountStrategies.ToDictionary(strategy => strategy.CustomerType);
    }

    public IReadOnlyList<Order> Orders => orders.AsReadOnly();

    public static bool IsValidName(string? name) => !string.IsNullOrWhiteSpace(name);
    public static bool IsPositiveInteger(int value) => value > 0;
    public static bool IsValidUnitPrice(decimal unitPrice) => unitPrice >= 0;
    public bool TryCreateOrder(
        string customerName,
        string productName,
        int quantity,
        decimal unitPrice,
        CustomerType customerType,
        [NotNullWhen(true)] out Order? order,
        out string error)
    {
        order = null;
        if (!IsValidName(customerName) || !IsValidName(productName))
        {
            error = "A value is required.";
            return false;
        }
        if (!IsPositiveInteger(quantity))
        {
            error = "Enter a positive whole number.";
            return false;
        }
        if (!IsValidUnitPrice(unitPrice))
        {
            error = "Enter a valid non-negative price.";
            return false;
        }
        if (!discountStrategies.TryGetValue(customerType, out IDiscountStrategy? discountStrategy))
        {
            error = "Invalid customer type.";
            return false;
        }
        if (orders.Exists(existing => existing.OrderID == nextOrderId))
        {
            error = $"Order ID {nextOrderId} already exists. Order was not created.";
            return false;
        }

        decimal subtotal;
        decimal discountAmount;
        try
        {
            subtotal = decimal.Round(quantity * unitPrice, 2, MidpointRounding.AwayFromZero);
            discountAmount = discountStrategy.CalculateDiscount(subtotal);
        }
        catch (OverflowException)
        {
            error = "Order subtotal is too large. Order was not created.";
            return false;
        }

        Order newOrder = new()
        {
            OrderID = nextOrderId,
            CustomerName = customerName.Trim(),
            ProductName = productName.Trim(),
            Quantity = quantity,
            UnitPrice = unitPrice,
            CustomerType = customerType,
            DiscountPercentage = discountStrategy.DiscountPercentage,
            DiscountAmount = discountAmount
        };

        orders.Add(newOrder);
        nextOrderId++;
        order = newOrder;
        error = string.Empty;
        return true;
    }

    public Order? FindOrder(int orderId) => orders.Find(order => order.OrderID == orderId);

    public bool TryUpdateStatus(int orderId, OrderStatus newStatus, out string error)
    {
        Order? order = FindOrder(orderId);
        if (order is null)
        {
            error = "Order not found.";
            return false;
        }

        bool allowed = order.Status switch
        {
            OrderStatus.Pending => newStatus is OrderStatus.Processing or OrderStatus.Cancelled,
            OrderStatus.Processing => newStatus is OrderStatus.Completed or OrderStatus.Cancelled,
            _ => false
        };

        if (!allowed)
        {
            error = $"Cannot change order status from {order.Status} to {newStatus}.";
            return false;
        }

        order.Status = newStatus;
        error = string.Empty;
        return true;
    }
}
