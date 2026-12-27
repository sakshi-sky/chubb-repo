// Method overloading: same method name, different parameters.
// The compiler picks the method at compile time, so this is static (compile-time) polymorphism.
// Changing only the return type is NOT overloading and gives a compile error.
class Calculator
{
    public int Add(int a, int b)
    {
        return a + b;
    }

    public int Add(int a, int b, int c)
    {
        return a + b + c;
    }

    public double Add(double a, double b)
    {
        return a + b;
    }

    public int Sub(int a, int b)
    {
        return a - b;
    }

    public double Sub(double a, double b)
    {
        return a - b;
    }

    public int Mul(int a, int b)
    {
        return a * b;
    }

    public double Mul(double a, double b)
    {
        return a * b;
    }

    public int Div(int a, int b)
    {
        return a / b;
    }

    public double Div(double a, double b)
    {
        return a / b;
    }

    public static void Run()
    {
        Calculator calc = new Calculator();

        Console.WriteLine(calc.Add(2, 3));
        Console.WriteLine(calc.Add(2, 3, 4));
        Console.WriteLine(calc.Add(10.5, 10.5));
        Console.WriteLine(calc.Sub(10, 4));
        Console.WriteLine(calc.Mul(3, 4));
        Console.WriteLine(calc.Div(10, 4));
        Console.WriteLine(calc.Div(10.0, 4.0));
    }
}
