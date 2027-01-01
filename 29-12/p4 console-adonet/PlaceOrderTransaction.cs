using System;
using System.Data;
using Microsoft.Data.SqlClient;

class PlaceOrderTransaction
{
    public static void Main(string[] args)
    {
        // Windows login, as used in class. On a Mac the SQL Server runs in Docker and has no Windows login,
        // so the TRAININGDB_CONNECTION environment variable (a SQL login string) can replace it.
        string connectionString =
            Environment.GetEnvironmentVariable("TRAININGDB_CONNECTION")
            ?? "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        using SqlConnection connection =
            new SqlConnection(connectionString);

        connection.Open();

        using SqlTransaction transaction =
            connection.BeginTransaction();

        try
        {
            // Step 1: Reduce product quantity

            string updateQuery = @"UPDATE Products
                                   SET Quantity = Quantity - @Quantity
                                   WHERE Id = @ProductId
                                   AND Quantity >= @Quantity";

            using SqlCommand updateCommand =
                new SqlCommand(updateQuery, connection, transaction);

            updateCommand.Parameters.Add("@Quantity", SqlDbType.Int).Value = 2;
            updateCommand.Parameters.Add("@ProductId", SqlDbType.Int).Value = 1;

            int rows = updateCommand.ExecuteNonQuery();

            if (rows == 0)
            {
                throw new Exception("Product not found or insufficient stock");
            }

            Console.WriteLine("Product quantity reduced");

            // Step 2: Insert order

            string insertQuery = @"INSERT INTO Orders
                                   (OrderNumber, ProductId, Quantity)
                                   VALUES (@OrderNumber, @ProductId, @Quantity)";

            using SqlCommand insertCommand =
                new SqlCommand(insertQuery, connection, transaction);

            insertCommand.Parameters.Add("@OrderNumber", SqlDbType.NVarChar, 20).Value = "ORD101";
            insertCommand.Parameters.Add("@ProductId", SqlDbType.Int).Value = 1;
            insertCommand.Parameters.Add("@Quantity", SqlDbType.Int).Value = 2;

            insertCommand.ExecuteNonQuery();

            Console.WriteLine("Order created");

            // Both operations succeeded

            transaction.Commit();

            Console.WriteLine("Transaction committed successfully");
        }
        catch (Exception ex)
        {
            transaction.Rollback();

            Console.WriteLine("Error: " + ex.Message);
            Console.WriteLine("Transaction rolled back");
        }
    }
}
