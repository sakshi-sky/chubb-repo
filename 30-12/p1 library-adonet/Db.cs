using Microsoft.Data.SqlClient;

static class Db
{
    // Set LIBRARYDB_CONNECTION to use a SQL login. Otherwise Windows login is used.
    public static readonly string ConnectionString =
        Environment.GetEnvironmentVariable("LIBRARYDB_CONNECTION")
        ?? "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

    public static void PrintBooks(SqlDataReader reader)
    {
        Console.WriteLine($"{"Id",-4}{"Title",-25}{"Category",-14}{"Copies"}");
        int count = 0;
        while (reader.Read())
        {
            Console.WriteLine($"{reader.GetInt32(0),-4}{reader.GetString(1),-25}{reader.GetString(2),-14}{reader.GetInt32(3)}");
            count++;
        }
        Console.WriteLine($"{count} book(s)");
    }

    public static int GetCopies(SqlConnection connection, int bookId, SqlTransaction? transaction = null)
    {
        using var command = new SqlCommand("SELECT AvailableCopies FROM Books WHERE Id = @id", connection, transaction);
        command.Parameters.AddWithValue("@id", bookId);
        return Convert.ToInt32(command.ExecuteScalar());
    }
}
