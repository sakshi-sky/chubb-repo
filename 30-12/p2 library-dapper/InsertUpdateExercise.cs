using Dapper;
using Microsoft.Data.SqlClient;

// Exercise 3: insert a book, then update its copies, with parameterized Execute() calls.
static class InsertUpdateExercise
{
    public static void Run()
    {
        using SqlConnection connection = Db.CreateConnection();

        int inserted = connection.Execute(
            "INSERT INTO Books (Title, Category, AvailableCopies) VALUES (@Title, @Category, @AvailableCopies)",
            new { Title = "Computer Networks", Category = "Technology", AvailableCopies = 4 });
        Console.WriteLine($"Rows inserted: {inserted}");

        int id = connection.ExecuteScalar<int>(
            "SELECT MAX(Id) FROM Books WHERE Title = @Title",
            new { Title = "Computer Networks" });
        Console.WriteLine($"Computer Networks has ID {id}");

        int updated = connection.Execute(
            "UPDATE Books SET AvailableCopies = @AvailableCopies WHERE Id = @Id",
            new { AvailableCopies = 9, Id = id });
        Console.WriteLine($"Rows updated: {updated}");

        Book book = connection.QuerySingle<Book>(
            "SELECT Id, Title, Category, AvailableCopies FROM Books WHERE Id = @Id",
            new { Id = id });
        Console.WriteLine($"Now: {book.Title}, {book.AvailableCopies} copies");
    }
}
