using System;
using Microsoft.Data.SqlClient;

class ConnectionDemo
{
    public static void Main(string[] args)
    {
        // Windows login, as used in class. On a Mac the SQL Server runs in Docker and has no Windows login,
        // so the TRAININGDB_CONNECTION environment variable (a SQL login string) can replace it.
        string connectionString =
            Environment.GetEnvironmentVariable("TRAININGDB_CONNECTION")
            ?? "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        try
        {
            using SqlConnection connection = new SqlConnection(connectionString);

            Console.WriteLine("Before Open: " + connection.State);

            connection.Open();

            Console.WriteLine("Connected successfully");

            Console.WriteLine("After Open: " + connection.State);

            connection.Close();

            Console.WriteLine("After Close: " + connection.State);
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
        }
    }
}
