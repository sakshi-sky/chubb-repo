class Employee
{
    public string Name { get; set; }

    public Employee(string name)
    {
        Name = name;

        Console.WriteLine("Employee constructor " + Name);
    }
}
