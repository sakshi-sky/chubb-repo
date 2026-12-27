namespace OopExercises;

class Inventory
{
    private int availableQuantity;

    public int ItemId { get; set; }
    public string ItemName { get; set; } = "";

    public int AvailableQuantity
    {
        get { return availableQuantity; }
    }

    public Inventory(int itemId, string itemName, int openingQuantity)
    {
        ItemId = itemId;
        ItemName = itemName;
        availableQuantity = openingQuantity > 0 ? openingQuantity : 0;
    }

    public void AddStock(int quantity)
    {
        if (quantity <= 0)
        {
            Console.WriteLine("Invalid quantity. Must be greater than zero");
            return;
        }
        availableQuantity += quantity;
    }

    public void RemoveStock(int quantity)
    {
        if (quantity <= 0)
        {
            Console.WriteLine("Invalid quantity. Must be greater than zero");
            return;
        }
        if (quantity > availableQuantity)
        {
            Console.WriteLine("Not enough stock. Stock cannot go negative");
            return;
        }
        availableQuantity -= quantity;
    }

    public void DisplayStock()
    {
        Console.WriteLine($"Item {ItemId} - {ItemName}: {availableQuantity} in stock");
    }
}
