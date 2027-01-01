using Microsoft.Data.SqlClient;

static class Db
{
    // Set LIBRARYDB_CONNECTION to use a SQL login. Otherwise Windows login is used.
    public static readonly string ConnectionString =
        Environment.GetEnvironmentVariable("LIBRARYDB_CONNECTION")
        ?? "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

    public static SqlConnection CreateConnection() => new SqlConnection(ConnectionString);

    public static void PrintBooks(IEnumerable<Book> books)
    {
        Console.WriteLine($"{"Id",-4}{"Title",-25}{"Category",-14}{"Copies"}");
        int count = 0;
        foreach (Book book in books)
        {
            Console.WriteLine(book);
            count++;
        }
        Console.WriteLine($"{count} book(s)");
    }
}
