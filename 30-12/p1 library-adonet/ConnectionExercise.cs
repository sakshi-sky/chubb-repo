using Microsoft.Data.SqlClient;

// Exercise 1: open and close a connection with a using block.
static class ConnectionExercise
{
    public static void Run()
    {
        using (SqlConnection connection = new SqlConnection(Db.ConnectionString))
        {
            Console.WriteLine("State before Open: " + connection.State);
            connection.Open();
            Console.WriteLine("State after Open: " + connection.State);
            Console.WriteLine("Connected to database: " + connection.Database);
        }
        // The using block closes the connection here.
        Console.WriteLine("Connection closed by the using block.");
    }
}
