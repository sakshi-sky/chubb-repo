using System;

class ThrowDemo
{
    public static void RegisterStudent(int age)
    {
        if (age < 18)
        {
            throw new ArgumentException("Minimum age is 18");
        }

        Console.WriteLine("Registration successful");
    }

    public static void Run()
    {
        try
        {
            RegisterStudent(15);
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
        }

        Console.WriteLine("Application continues");
    }
}
