using Microsoft.Data.SqlClient;

// Exercise 3: filter by category with a parameterized query.
static class FilterBooksExercise
{
    public static void Run()
    {
        Console.Write("Enter a category: ");
        string category = (Console.ReadLine() ?? "").Trim();

        using SqlConnection connection = new SqlConnection(Db.ConnectionString);
        connection.Open();

        using SqlCommand command = new SqlCommand(
            "SELECT Id, Title, Category, AvailableCopies FROM Books WHERE Category = @category", connection);
        command.Parameters.AddWithValue("@category", category);

        using SqlDataReader reader = command.ExecuteReader();
        Db.PrintBooks(reader);
    }
}
