using System;

class OrderService
{
    public delegate void OrderHandler(string orderId);

    public event OrderHandler? OrderPlaced;

    public void PlaceOrder(string orderId)
    {
        Console.WriteLine("Order placed: " + orderId);

        OrderPlaced?.Invoke(orderId);
    }
}

class EventDemo
{
    public static void SendEmail(string orderId)
    {
        Console.WriteLine("Email sent for: " + orderId);
    }

    public static void SendSMS(string orderId)
    {
        Console.WriteLine("SMS sent for: " + orderId);
    }

    public static void NotifyWarehouse(string orderId)
    {
        Console.WriteLine("Warehouse notified: " + orderId);
    }

    public static void Run()
    {
        OrderService service = new OrderService();

        // Subscribe to the event
        service.OrderPlaced += SendEmail;
        service.OrderPlaced += SendSMS;
        service.OrderPlaced += NotifyWarehouse;

        service.PlaceOrder("ORD101");

        // Unsubscribe from the event
        service.OrderPlaced -= SendSMS;

        Console.WriteLine();

        service.PlaceOrder("ORD102");
    }
}
