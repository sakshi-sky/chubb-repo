using Dapper;
using Microsoft.Data.SqlClient;

// Exercise 4: delete the new book by ID with Execute().
static class DeleteExercise
{
    public static void Run()
    {
        using SqlConnection connection = Db.CreateConnection();

        int? id = connection.ExecuteScalar<int?>(
            "SELECT MAX(Id) FROM Books WHERE Title = @Title",
            new { Title = "Computer Networks" });

        if (id == null)
        {
            Console.WriteLine("Computer Networks was not found. Run the insert and update exercise first.");
            return;
        }

        int deleted = connection.Execute(
            "DELETE FROM Books WHERE Id = @Id",
            new { Id = id });
        Console.WriteLine($"Rows deleted: {deleted} (ID {id})");

        // Check that the book is gone. SELECT * FROM Books in SSMS shows the same.
        int remaining = connection.ExecuteScalar<int>(
            "SELECT COUNT(*) FROM Books WHERE Id = @Id", new { Id = id });
        Console.WriteLine(remaining == 0 ? "Verified: the book no longer exists." : "The book is still there.");
    }
}
