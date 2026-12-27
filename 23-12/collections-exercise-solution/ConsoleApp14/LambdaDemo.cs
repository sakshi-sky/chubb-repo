using System;

class LambdaDemo
{
    public delegate int Operation(int a, int b);

    public static void Run()
    {
        Operation add = (a, b) =>
        {
            int result = a + b;
            Console.WriteLine("Inside Lambda: " + result);
            return result;
        };

        Operation subtract = (a, b) => a - b;

        Operation multiply = (a, b) => a * b;

        Console.WriteLine("Addition: " + add(20, 10));

        Console.WriteLine("Subtraction: " + subtract(20, 10));

        Console.WriteLine("Multiplication: " + multiply(20, 10));
    }
}
