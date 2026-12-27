using System;

class MultipleCatchDemo
{
    public static void Run()
    {
        try
        {
            Console.Write("Enter a number: ");

            int number = int.Parse(Console.ReadLine()!);

            int result = 100 / number;

            Console.WriteLine("Result: " + result);
        }
        catch (FormatException)
        {
            Console.WriteLine("Please enter a valid integer");
        }
        catch (DivideByZeroException)
        {
            Console.WriteLine("Cannot divide by zero");
        }
        catch (Exception ex)
        {
            Console.WriteLine("Unexpected error: " + ex.Message);
        }
        finally
        {
            Console.WriteLine("Operation completed");
        }
    }
}
