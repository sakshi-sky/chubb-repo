using Microsoft.Data.SqlClient;

// Exercise 2: display all books with ExecuteReader and SqlDataReader.
static class ReadBooksExercise
{
    public static void Run()
    {
        using SqlConnection connection = new SqlConnection(Db.ConnectionString);
        connection.Open();

        using SqlCommand command = new SqlCommand(
            "SELECT Id, Title, Category, AvailableCopies FROM Books", connection);
        using SqlDataReader reader = command.ExecuteReader();
        Db.PrintBooks(reader);
    }
}
