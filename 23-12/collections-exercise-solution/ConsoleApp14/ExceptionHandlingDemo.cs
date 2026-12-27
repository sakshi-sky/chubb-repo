using System;

class ExceptionHandlingDemo
{
    public static void Run()
    {
        try
        {
            int a = 100;
            int b = 0;

            int result = a / b;

            Console.WriteLine(result);
        }
        catch (Exception ex)
        {
            Console.WriteLine("Error: " + ex.Message);
        }
        finally
        {
            Console.WriteLine("Execution completed");
        }

        Console.WriteLine("Application continues...");
    }
}
