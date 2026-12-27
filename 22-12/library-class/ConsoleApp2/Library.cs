class Library
{
    private int availableBooks = 50; // Read only

    public int AvailableBooks
    {
        get
        {
            return availableBooks;
        }
    }

    public void AddBooks(int quantity)
    {
        if (quantity > 0)
        {
            availableBooks += quantity;
        }
        else
        {
            Console.WriteLine("Invalid quantity");
        }
    }

    public void BorrowBooks(int quantity)
    {
        if (quantity > 0 && quantity <= availableBooks)
        {
            availableBooks -= quantity;
        }
        else
        {
            Console.WriteLine("Invalid quantity or insufficient books");
        }
    }
}
