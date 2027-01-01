using Dapper;
using Microsoft.Data.SqlClient;

// Exercise 5: asynchronous calls with OpenAsync, QueryAsync and ExecuteAsync.
static class AsyncExercise
{
    public static async Task RunAsync()
    {
        using SqlConnection connection = Db.CreateConnection();
        await connection.OpenAsync();

        Console.WriteLine("Before:");
        IEnumerable<Book> before = await connection.QueryAsync<Book>(
            "SELECT Id, Title, Category, AvailableCopies FROM Books");
        Db.PrintBooks(before);

        int inserted = await connection.ExecuteAsync(
            "INSERT INTO Books (Title, Category, AvailableCopies) VALUES (@Title, @Category, @AvailableCopies)",
            new { Title = "Nature Guide", Category = "Science", AvailableCopies = 3 });
        Console.WriteLine($"\nRows inserted: {inserted}\n");

        Console.WriteLine("After:");
        IEnumerable<Book> after = await connection.QueryAsync<Book>(
            "SELECT Id, Title, Category, AvailableCopies FROM Books");
        Db.PrintBooks(after);
    }
}
