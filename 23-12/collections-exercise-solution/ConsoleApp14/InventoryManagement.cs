namespace IntermediateExercises;

// Exercise 1: Inventory Management - List<Product>
class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public double Price { get; set; }
    public int Quantity { get; set; }

    public Product(int id, string name, double price, int quantity)
    {
        Id = id;
        Name = name;
        Price = price;
        Quantity = quantity;
    }

    public override string ToString()
    {
        return $"{Id} | {Name} | Price {Price} | Qty {Quantity}";
    }
}

class InventoryManagement
{
    static Product? FindById(List<Product> products, int id)
    {
        foreach (Product product in products)
        {
            if (product.Id == id)
            {
                return product;
            }
        }
        return null;
    }

    static void AddProduct(List<Product> products, Product newProduct)
    {
        if (FindById(products, newProduct.Id) != null)
        {
            Console.WriteLine($"Cannot add: product ID {newProduct.Id} already exists");
            return;
        }
        products.Add(newProduct);
        Console.WriteLine($"Added: {newProduct}");
    }

    static void SearchProduct(List<Product> products, int id)
    {
        Product? product = FindById(products, id);
        if (product == null)
        {
            Console.WriteLine($"Product {id} not found");
        }
        else
        {
            Console.WriteLine($"Found: {product}");
        }
    }

    static void UpdateQuantity(List<Product> products, int id, int newQuantity)
    {
        Product? product = FindById(products, id);
        if (product == null)
        {
            Console.WriteLine($"Cannot update: product {id} not found");
            return;
        }
        if (newQuantity < 0)
        {
            Console.WriteLine("Cannot update: quantity cannot be negative");
            return;
        }
        product.Quantity = newQuantity;
        Console.WriteLine($"Updated: {product}");
    }

    static void RemoveProduct(List<Product> products, int id)
    {
        Product? product = FindById(products, id);
        if (product == null)
        {
            Console.WriteLine($"Cannot remove: product {id} not found");
            return;
        }
        products.Remove(product);
        Console.WriteLine($"Removed: {product.Name}");
    }

    static void DisplayLowStock(List<Product> products, int limit)
    {
        Console.WriteLine($"Products with quantity below {limit}:");
        bool any = false;
        foreach (Product product in products)
        {
            if (product.Quantity < limit)
            {
                Console.WriteLine("  " + product);
                any = true;
            }
        }
        if (!any)
        {
            Console.WriteLine("  None");
        }
    }

    static double TotalInventoryValue(List<Product> products)
    {
        double total = 0;
        foreach (Product product in products)
        {
            total += product.Price * product.Quantity;
        }
        return total;
    }

    static void DisplayMostExpensive(List<Product> products)
    {
        if (products.Count == 0)
        {
            Console.WriteLine("No products in the inventory");
            return;
        }
        Product best = products[0];
        foreach (Product product in products)
        {
            if (product.Price > best.Price)
            {
                best = product;
            }
        }
        Console.WriteLine($"Most expensive: {best}");
    }

    public static void Run()
    {
        List<Product> products = new List<Product>()
        {
            new Product(101, "Laptop", 55000, 10),
            new Product(102, "Mouse", 800, 25),
            new Product(103, "Keyboard", 1500, 15),
            new Product(104, "Monitor", 12000, 3),
            new Product(105, "Webcam", 3000, 2)
        };

        // 1. Add a new product, ensuring the ID is unique
        AddProduct(products, new Product(106, "Headphones", 2500, 8));
        AddProduct(products, new Product(101, "Tablet", 20000, 5));   // duplicate ID

        // 2. Search for a product by ID
        SearchProduct(products, 103);
        SearchProduct(products, 999);

        // 3. Update the quantity of a product
        UpdateQuantity(products, 102, 30);
        UpdateQuantity(products, 999, 5);

        // 4. Remove a product by ID
        RemoveProduct(products, 103);
        RemoveProduct(products, 999);

        // 5. Display products with quantity below 5
        DisplayLowStock(products, 5);

        // 6. Total inventory value
        Console.WriteLine("Total inventory value: " + TotalInventoryValue(products));

        // 7. Most expensive product
        DisplayMostExpensive(products);
    }
}
