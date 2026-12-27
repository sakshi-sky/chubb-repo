using System;

// Custom exception: our own exception type, made by inheriting from Exception
class InsufficientStockException : Exception
{
    public InsufficientStockException(string message) : base(message)
    {
    }
}

class CustomExceptionDemo
{
    public static void PlaceOrder(int quantity)
    {
        int availableStock = 10;

        if (quantity > availableStock)
        {
            throw new InsufficientStockException(
                "Requested quantity exceeds available stock");
        }

        Console.WriteLine("Order placed successfully");
    }

    public static void Run()
    {
        try
        {
            PlaceOrder(15);
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
        }
    }
}
