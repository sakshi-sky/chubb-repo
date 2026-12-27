namespace ConsoleApp1
{
    internal class Employee
    {
        public int ID { get; } // Read only prop

        public string Name { get; set; } = "";
        public string Department { get; set; } = "";
        public double Salary { get; set; }

        public Employee(int id)
        {
            ID = id;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {ID}"); // getter
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Department: {Department}");
            Console.WriteLine($"Salary: {Salary}");
        }
    }

    // Calculator Class -- Add, Sub, Mul, Div -- call the methods from Main
}
