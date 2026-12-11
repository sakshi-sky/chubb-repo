using OrderManagement.Models;
using OrderManagement.Services;
using OrderManagement.Services.DiscountStrategies;

OrderService orderService = new(new IDiscountStrategy[]
{
    new RegularCustomerDiscountStrategy(),
    new PremiumCustomerDiscountStrategy(),
    new CorporateCustomerDiscountStrategy()
});

while (true)
{
    Console.WriteLine("\nOrder Management");
    Console.WriteLine("1. Create order");
    Console.WriteLine("2. Display all orders");
    Console.WriteLine("3. Search order by ID");
    Console.WriteLine("4. Cancel order");
    Console.WriteLine("5. Exit");
    Console.WriteLine("6. Update order status");
    Console.Write("Choose an option: ");

    string? choice = Console.ReadLine();
    if (choice is null || choice == "5")
    {
        return;
    }

    switch (choice)
    {
        case "1":
            string? customerName = ReadRequiredText("Customer name: ");
            if (customerName is null) return;

            string? productName = ReadRequiredText("Product name: ");
            if (productName is null) return;

            int? quantity = ReadPositiveInt("Quantity: ");
            if (quantity is null) return;

            decimal? unitPrice = ReadUnitPrice();
            if (unitPrice is null) return;

            CustomerType? customerType = ReadCustomerType();
            if (customerType is null) return;

            if (orderService.TryCreateOrder(
                customerName, productName, quantity.Value, unitPrice.Value, customerType.Value,
                out Order? newOrder, out string creationError))
            {
                Console.WriteLine($"Order created successfully. Order ID: {newOrder.OrderID}");
            }
            else
            {
                Console.WriteLine(creationError);
            }
            break;

        case "2":
            if (orderService.Orders.Count == 0)
            {
                Console.WriteLine("No orders found.");
            }
            else
            {
                foreach (Order order in orderService.Orders)
                {
                    DisplayOrder(order);
                }
            }
            break;

        case "3":
        case "4":
        case "6":
            int? orderId = ReadPositiveInt("Order ID: ");
            if (orderId is null) return;

            Order? matchingOrder = orderService.FindOrder(orderId.Value);
            if (matchingOrder is null)
            {
                Console.WriteLine("Order not found.");
            }
            else if (choice == "3")
            {
                DisplayOrder(matchingOrder);
            }
            else if (choice == "4")
            {
                if (orderService.TryUpdateStatus(orderId.Value, OrderStatus.Cancelled, out string statusError))
                {
                    Console.WriteLine($"Order {matchingOrder.OrderID} cancelled successfully.");
                }
                else
                {
                    Console.WriteLine(statusError);
                }
            }
            else
            {
                OrderStatus? newStatus = ReadOrderStatus();
                if (newStatus is null) return;

                if (orderService.TryUpdateStatus(orderId.Value, newStatus.Value, out string statusError))
                {
                    Console.WriteLine($"Order {matchingOrder.OrderID} status updated to {matchingOrder.Status}.");
                }
                else
                {
                    Console.WriteLine(statusError);
                }
            }
            break;

        default:
            Console.WriteLine("Invalid option. Choose a number from 1 to 6.");
            break;
    }
}

static string? ReadRequiredText(string prompt)
{
    while (true)
    {
        Console.Write(prompt);
        string? input = Console.ReadLine();
        if (input is null) return null;

        if (OrderService.IsValidName(input))
        {
            return input.Trim();
        }

        Console.WriteLine("A value is required.");
    }
}

static int? ReadPositiveInt(string prompt)
{
    while (true)
    {
        Console.Write(prompt);
        string? input = Console.ReadLine();
        if (input is null) return null;

        if (int.TryParse(input, out int value) && OrderService.IsPositiveInteger(value))
        {
            return value;
        }

        Console.WriteLine("Enter a positive whole number.");
    }
}

static decimal? ReadUnitPrice()
{
    while (true)
    {
        Console.Write("Unit price: ");
        string? input = Console.ReadLine();
        if (input is null) return null;

        if (decimal.TryParse(input, out decimal value) && OrderService.IsValidUnitPrice(value))
        {
            return value;
        }

        Console.WriteLine("Enter a valid non-negative price.");
    }
}

static CustomerType? ReadCustomerType()
{
    while (true)
    {
        Console.WriteLine("Customer type: 1. Regular (0%)  2. Premium (10%)  3. Corporate (15%)");
        Console.Write("Choose a customer type: ");
        string? input = Console.ReadLine();
        if (input is null) return null;

        switch (input)
        {
            case "1": return CustomerType.Regular;
            case "2": return CustomerType.Premium;
            case "3": return CustomerType.Corporate;
            default:
                Console.WriteLine("Invalid customer type. Choose a number from 1 to 3.");
                break;
        }
    }
}

static OrderStatus? ReadOrderStatus()
{
    while (true)
    {
        Console.WriteLine("1. Pending  2. Processing  3. Completed  4. Cancelled");
        Console.Write("New status: ");
        string? input = Console.ReadLine();
        if (input is null) return null;

        switch (input)
        {
            case "1": return OrderStatus.Pending;
            case "2": return OrderStatus.Processing;
            case "3": return OrderStatus.Completed;
            case "4": return OrderStatus.Cancelled;
            default:
                Console.WriteLine("Invalid status. Choose a number from 1 to 4.");
                break;
        }
    }
}

static void DisplayOrder(Order order)
{
    Console.WriteLine(
        $"Order ID: {order.OrderID} | Customer: {order.CustomerName} | " +
        $"Product: {order.ProductName} | Quantity: {order.Quantity} | " +
        $"Unit price: {order.UnitPrice:F2} | Status: {order.Status} | " +
        $"Customer type: {order.CustomerType} | " +
        $"Discount: {order.DiscountPercentage}% | Subtotal: {order.Subtotal:F2} | " +
        $"Discount amount: {order.DiscountAmount:F2} | Total: {order.Total:F2}");
}
