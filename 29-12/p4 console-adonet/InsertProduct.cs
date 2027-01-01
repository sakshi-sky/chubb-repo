using System;
using System.Data;
using Microsoft.Data.SqlClient;

class InsertProduct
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

        string query = @"INSERT INTO Products (Name, Price, Quantity)
                         VALUES (@Name, @Price, @Quantity)"; // parameterised query

        using SqlCommand command = new SqlCommand(query, connection);

        command.Parameters.Add("@Name", SqlDbType.NVarChar, 100).Value = "Monitor";

        command.Parameters.Add("@Price", SqlDbType.Int).Value = 12000;

        command.Parameters.Add("@Quantity", SqlDbType.Int).Value = 5;

        int rows = command.ExecuteNonQuery();

        Console.WriteLine("Rows inserted: " + rows);
    }
}
