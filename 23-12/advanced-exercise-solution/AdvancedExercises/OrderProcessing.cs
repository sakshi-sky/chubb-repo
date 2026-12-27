namespace AdvancedExercises.Exercise7;

// Exercise 7: Order Processing using Exception Handling

// 3. Custom exception
class InsufficientStockException : Exception
{
    public InsufficientStockException(string message) : base(message)
    {
    }
}

class Product
{
    public string Name { get; set; } = "";
    public int AvailableStock { get; set; }
}

class OrderProcessing
{
    static void ProcessOrder(Product product, string? input)
    {
        try
        {
            // 1. FormatException when the input is not a number
            int quantity = int.Parse(input!);

            // 2. Zero or negative quantity
            if (quantity <= 0)
            {
                throw new ArgumentException("Quantity must be greater than zero");
            }

            // 4. More than the stock
            if (quantity > product.AvailableStock)
            {
                throw new InsufficientStockException(
                    $"Only {product.AvailableStock} units available, requested {quantity}");
            }

            // 5. Reduce the stock
            product.AvailableStock -= quantity;
            Console.WriteLine($"Order placed for {quantity} units. Stock left: {product.AvailableStock}");
        }
        catch (FormatException)
        {
            Console.WriteLine("Please enter a valid whole number");
        }
        catch (ArgumentException ex)
        {
            Console.WriteLine("Invalid quantity: " + ex.Message);
        }
        catch (InsufficientStockException ex)
        {
            Console.WriteLine("Out of stock: " + ex.Message);
        }
        finally
        {
            // 6. Always runs
            Console.WriteLine("Order processing completed");
        }
    }

    public static void Run()
    {
        Product product = new Product { Name = "Laptop", AvailableStock = 20 };

        Console.WriteLine($"{product.Name}: {product.AvailableStock} units in stock");
        Console.WriteLine("Enter quantities to purchase, one per line (empty line to stop):");

        while (true)
        {
            Console.Write("Quantity: ");
            string? input = Console.ReadLine();

            if (string.IsNullOrEmpty(input))
            {
                break;
            }

            ProcessOrder(product, input);
        }
    }
}
