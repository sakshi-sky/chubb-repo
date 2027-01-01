using Microsoft.Data.SqlClient;

// Exercise 6: total number of books with COUNT(*) and ExecuteScalar.
static class CountBooksExercise
{
    public static void Run()
    {
        using SqlConnection connection = new SqlConnection(Db.ConnectionString);
        connection.Open();

        using SqlCommand command = new SqlCommand("SELECT COUNT(*) FROM Books", connection);
        int total = (int)command.ExecuteScalar();
        Console.WriteLine($"Total books: {total}");
    }
}
