using Microsoft.Data.SqlClient;

// Exercise 7: borrow a book. The stock update and the loan insert commit together or not at all.
static class BorrowTransactionExercise
{
    public static void Run()
    {
        using SqlConnection connection = new SqlConnection(Db.ConnectionString);
        connection.Open();

        Console.WriteLine($"Copies of book 1 before: {Db.GetCopies(connection, 1)}");

        Console.WriteLine("\nBorrow with loan code L003:");
        Borrow(connection, 1, "L003", "Anil");
        Console.WriteLine($"Copies of book 1 after: {Db.GetCopies(connection, 1)}");

        Console.WriteLine("\nBorrow again with the same loan code L003:");
        Borrow(connection, 1, "L003", "Anil");
        Console.WriteLine($"Copies of book 1 after the failed attempt: {Db.GetCopies(connection, 1)}");
    }

    static bool Borrow(SqlConnection connection, int bookId, string loanCode, string borrower)
    {
        using SqlTransaction transaction = connection.BeginTransaction();
        try
        {
            // Reduce stock only when a copy is available.
            using SqlCommand update = new SqlCommand(
                "UPDATE Books SET AvailableCopies = AvailableCopies - 1 WHERE Id = @id AND AvailableCopies > 0",
                connection, transaction);
            update.Parameters.AddWithValue("@id", bookId);

            if (update.ExecuteNonQuery() == 0)
            {
                transaction.Rollback();
                Console.WriteLine("No copies available (or the book does not exist). Rolled back.");
                return false;
            }

            using SqlCommand insert = new SqlCommand(
                "INSERT INTO BookLoans (LoanCode, BookId, Borrower) VALUES (@code, @id, @borrower)",
                connection, transaction);
            insert.Parameters.AddWithValue("@code", loanCode);
            insert.Parameters.AddWithValue("@id", bookId);
            insert.Parameters.AddWithValue("@borrower", borrower);
            insert.ExecuteNonQuery();

            transaction.Commit();
            Console.WriteLine("Committed: stock reduced and loan added.");
            return true;
        }
        catch (SqlException ex)
        {
            transaction.Rollback();
            Console.WriteLine("Error: " + ex.Message);
            Console.WriteLine("Rolled back.");
            return false;
        }
    }
}
