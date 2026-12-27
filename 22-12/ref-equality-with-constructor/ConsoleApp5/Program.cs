class Program
{
    public static void Main(string[] args)
    {
        Employee emp1 = new Employee(101, "Rahul");

        Employee emp2 = new Employee(101, "Rahul");

        Console.WriteLine(emp1 == emp2);
    }
}
