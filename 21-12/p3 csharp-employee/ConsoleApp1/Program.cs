using ConsoleApp1;

public class Program
{
    public static void Main()
    {
        Employee emp = new Employee(87678);
        emp.Name = "Rohit";
        emp.Department = "IT";
        emp.Salary = 68000;

        emp.DisplayDetails();
    }
}
