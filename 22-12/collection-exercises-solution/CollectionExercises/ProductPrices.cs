namespace CollectionExercises;

// Exercise 2: Product Prices - Dictionary
class ProductPrices
{
    public static void Run()
    {
        Dictionary<string, int> products = new Dictionary<string, int>()
        {
            { "Laptop", 55000 },
            { "Mouse", 800 },
            { "Keyboard", 1500 },
            { "Monitor", 12000 },
            { "Headphones", 2500 }
        };

        // 1. Add "Webcam" with a price of 3000
        products.Add("Webcam", 3000);

        // 2. Update the Laptop price to 52000
        products["Laptop"] = 52000;

        // 3. Remove Mouse
        products.Remove("Mouse");

        // 4. Display the price of Monitor
        Console.WriteLine("Monitor price: " + products["Monitor"]);

        // 5. Check whether "Printer" exists
        Console.WriteLine("Printer exists: " + products.ContainsKey("Printer"));

        // 6. Attempt to add another Keyboard using TryAdd()
        bool added = products.TryAdd("Keyboard", 2000);
        Console.WriteLine("Keyboard added again: " + added);

        // 7. Retrieve the price of Printer using TryGetValue()
        if (products.TryGetValue("Printer", out int printerPrice))
        {
            Console.WriteLine("Printer price: " + printerPrice);
        }
        else
        {
            Console.WriteLine("Printer not found");
        }

        // 8. Display all products and prices
        foreach (var product in products)
        {
            Console.WriteLine($"{product.Key} - {product.Value}");
        }

        // 9. Display the total number of products
        Console.WriteLine("Total products: " + products.Count);
    }
}
