using Dapper;
using Microsoft.Data.SqlClient;

// Exercise 2: read one book by ID.
static class ReadByIdExercise
{
    public static void Run()
    {
        Console.Write("Enter a book ID: ");
        if (!int.TryParse(Console.ReadLine(), out int id))
        {
            Console.WriteLine("The ID must be a number.");
            return;
        }

        using SqlConnection connection = Db.CreateConnection();

        Book? book = connection.QuerySingleOrDefault<Book>(
            "SELECT Id, Title, Category, AvailableCopies FROM Books WHERE Id = @Id",
            new { Id = id });

        if (book == null)
            Console.WriteLine($"No book found with ID {id}.");
        else
            Console.WriteLine($"Found: {book.Title} ({book.Category}), {book.AvailableCopies} copies");
    }
}
