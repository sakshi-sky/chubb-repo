using System;
using Microsoft.Data.SqlClient;

class ReadProducts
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

        string query = "SELECT Id, Name, Price, Quantity FROM Products";

        using SqlCommand command =
            new SqlCommand(query, connection);

        using SqlDataReader reader = command.ExecuteReader(); // for insert, update, delete -- ExecuteNonQuery()

        while (reader.Read())
        {
            int id = reader.GetInt32(0);

            string name = reader.GetString(1);

            int price = reader.GetInt32(2);

            int quantity = reader.GetInt32(3);

            Console.WriteLine($"{id} - {name} - {price} - {quantity}");
        }
    }
}
