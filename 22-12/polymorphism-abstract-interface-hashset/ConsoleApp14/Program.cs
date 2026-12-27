class Program
{
    public static void Main(string[] args)
    {
        Console.WriteLine("--- Overloading (Calculator) ---");
        Calculator.Run();

        Console.WriteLine("--- Encapsulation (SalaryAccount) ---");
        SalaryAccount.Run();

        Console.WriteLine("--- Overriding (Worker, Programmer) ---");
        Programmer.Run();

        Console.WriteLine("--- Abstract class (Report) ---");
        ExcelReportDoc.Run();

        Console.WriteLine("--- Interface (INotification) ---");
        Smartphone.Run();

        Console.WriteLine("--- base constructor (Person, Coder) ---");
        Coder.Run();

        Console.WriteLine("--- HashSet (earlier topic) ---");
        HashSetDemo.Run();
    }
}
