using System;

class DelegateDemo
{
    public delegate int Operation(int a, int b);

    public static int Add(int a, int b)
    {
        return a + b;
    }

    public static int Multiply(int a, int b)
    {
        return a * b;
    }

    public static void Run()
    {
        Operation op = Add;

        Console.WriteLine(op(10, 20));

        op = Multiply;

        Console.WriteLine(op(10, 20));
    }
}
