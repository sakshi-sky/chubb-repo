using Microsoft.Data.SqlClient;

// Exercise 4: insert a book with ExecuteNonQuery and parameters.
static class InsertBookExercise
{
    public static void Run()
    {
        using SqlConnection connection = new SqlConnection(Db.ConnectionString);
        connection.Open();

        using SqlCommand command = new SqlCommand(
            "INSERT INTO Books (Title, Category, AvailableCopies) VALUES (@title, @category, @copies)", connection);
        command.Parameters.AddWithValue("@title", "Data Structures");
        command.Parameters.AddWithValue("@category", "Technology");
        command.Parameters.AddWithValue("@copies", 5);

        int rows = command.ExecuteNonQuery();
        Console.WriteLine($"Rows inserted: {rows}");
    }
}
