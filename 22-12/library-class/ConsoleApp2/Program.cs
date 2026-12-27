class Program
{
    public static void Main(string[] args)
    {
        Library library = new Library();

        Console.WriteLine(library.AvailableBooks);

        library.AddBooks(10);

        Console.WriteLine(library.AvailableBooks);

        library.BorrowBooks(20);

        Console.WriteLine(library.AvailableBooks);

        library.BorrowBooks(100);

        Console.WriteLine(library.AvailableBooks);
    }
}
