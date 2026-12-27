namespace AdvancedExercises.Exercise1;

// Exercise 1: Product Inventory using LINQ
class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Category { get; set; } = "";
    public decimal Price { get; set; }
    public int Quantity { get; set; }
}

class ProductInventory
{
    public static void Run()
    {
        List<Product> products = new List<Product>()
        {
            new Product { Id = 101, Name = "Laptop", Category = "Electronics", Price = 55000, Quantity = 10 },
            new Product { Id = 102, Name = "Mouse", Category = "Accessories", Price = 800, Quantity = 20 },
            new Product { Id = 103, Name = "Keyboard", Category = "Accessories", Price = 1500, Quantity = 15 },
            new Product { Id = 104, Name = "Monitor", Category = "Electronics", Price = 12000, Quantity = 5 },
            new Product { Id = 105, Name = "Webcam", Category = "Accessories", Price = 3000, Quantity = 3 },
            new Product { Id = 106, Name = "Tablet", Category = "Electronics", Price = 25000, Quantity = 8 }
        };

        // 1. Products priced above 5000
        Console.WriteLine("Products priced above 5000:");
        foreach (var p in products.Where(p => p.Price > 5000))
        {
            Console.WriteLine($"  {p.Name} - {p.Price}");
        }

        // 2. Only product names using Select()
        Console.WriteLine("Product names: " + string.Join(", ", products.Select(p => p.Name)));

        // 3. Sort by price, descending
        Console.WriteLine("Sorted by price (high to low):");
        foreach (var p in products.OrderByDescending(p => p.Price))
        {
            Console.WriteLine($"  {p.Name} - {p.Price}");
        }

        // 4. Three most expensive products
        Console.WriteLine("Three most expensive products:");
        foreach (var p in products.OrderByDescending(p => p.Price).Take(3))
        {
            Console.WriteLine($"  {p.Name} - {p.Price}");
        }

        // 5. Group by category
        Console.WriteLine("Products by category:");
        foreach (var group in products.GroupBy(p => p.Category))
        {
            Console.WriteLine($"  {group.Key}: {string.Join(", ", group.Select(p => p.Name))}");
        }

        // 6. Average product price
        Console.WriteLine("Average price: " + products.Average(p => p.Price).ToString("F2"));

        // 7. Total inventory value
        Console.WriteLine("Total inventory value: " + products.Sum(p => p.Price * p.Quantity));

        // 8. Products with quantity below 5
        Console.WriteLine("Products with quantity below 5:");
        foreach (var p in products.Where(p => p.Quantity < 5))
        {
            Console.WriteLine($"  {p.Name} - quantity {p.Quantity}");
        }
    }
}
