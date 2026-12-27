using System;

public static class NumberExtensions
{
    public static bool IsEven(this int number)
    {
        return number % 2 == 0;
    }

    public static int Square(this int number)
    {
        return number * number;
    }

    public static bool IsPositive(this int number)
    {
        return number > 0;
    }
}

class NumberExtensionsDemo
{
    public static void Run()
    {
        int number = 10;

        Console.WriteLine("Even: " + number.IsEven());

        Console.WriteLine("Square: " + number.Square());

        Console.WriteLine("Positive: " + number.IsPositive());
    }
}
