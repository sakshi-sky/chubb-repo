using Microsoft.Data.SqlClient;

// Exercise 5: update the new book to 7 copies, then delete only that book by its ID.
static class UpdateDeleteExercise
{
    public static void Run()
    {
        using SqlConnection connection = new SqlConnection(Db.ConnectionString);
        connection.Open();

        // Find the book added in exercise 4.
        using SqlCommand find = new SqlCommand(
            "SELECT MAX(Id) FROM Books WHERE Title = @title", connection);
        find.Parameters.AddWithValue("@title", "Data Structures");
        object? result = find.ExecuteScalar();
        if (result == null || result == DBNull.Value)
        {
            Console.WriteLine("Data Structures was not found. Run the insert exercise first.");
            return;
        }
        int id = Convert.ToInt32(result);
        Console.WriteLine($"Data Structures has ID {id}");

        using SqlCommand update = new SqlCommand(
            "UPDATE Books SET AvailableCopies = @copies WHERE Id = @id", connection);
        update.Parameters.AddWithValue("@copies", 7);
        update.Parameters.AddWithValue("@id", id);
        Console.WriteLine($"Rows updated: {update.ExecuteNonQuery()}");
        Console.WriteLine($"Copies now: {Db.GetCopies(connection, id)}");

        using SqlCommand delete = new SqlCommand(
            "DELETE FROM Books WHERE Id = @id", connection);
        delete.Parameters.AddWithValue("@id", id);
        Console.WriteLine($"Rows deleted: {delete.ExecuteNonQuery()}");
    }
}
