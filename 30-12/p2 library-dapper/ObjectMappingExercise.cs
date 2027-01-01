using Dapper;
using Microsoft.Data.SqlClient;

// Exercise 1: map rows to Book objects with Query<Book>().
static class ObjectMappingExercise
{
    public static void Run()
    {
        using SqlConnection connection = Db.CreateConnection();

        IEnumerable<Book> books = connection.Query<Book>(
            "SELECT Id, Title, Category, AvailableCopies FROM Books");

        Db.PrintBooks(books);
    }
}
