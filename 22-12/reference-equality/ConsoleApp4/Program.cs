class Program
{
    public static void Main(string[] args)
    {
        Employee emp1 = new Employee
        {
            Id = 101,
            Name = "Rahul"
        };

        Employee emp2 = new Employee
        {
            Id = 101,
            Name = "Rahul"
        };

        Console.WriteLine(emp1 == emp2); // False -- Reference
    }
}
