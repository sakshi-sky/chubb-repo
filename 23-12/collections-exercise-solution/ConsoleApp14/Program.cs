class Program
{
    public static void Main(string[] args)
    {
        Console.WriteLine("--- Lambda expressions on a list ---");
        LambdaListDemo.Run();

        Console.WriteLine("\n--- Lambda expressions ---");
        LambdaDemo.Run();

        Console.WriteLine("\n--- Events ---");
        EventDemo.Run();

        Console.WriteLine("\n--- Delegate passed to a method ---");
        DeliveryDelegateDemo.Run();

        Console.WriteLine("\n--- Delegates ---");
        DelegateDemo.Run();

        Console.WriteLine("\n--- Hashtable ---");
        HashtableDemo.Run();

        Console.WriteLine("\n--- Custom exception ---");
        CustomExceptionDemo.Run();

        Console.WriteLine("\n--- throw ---");
        ThrowDemo.Run();

        Console.WriteLine("\n--- try, catch, finally ---");
        ExceptionHandlingDemo.Run();

        Console.WriteLine("\n--- Type pattern matching ---");
        PatternMatchingDemo.Run();

        Console.WriteLine("\n--- Number extension methods ---");
        NumberExtensionsDemo.Run();

        Console.WriteLine("\n--- Extension method ---");
        ConsoleApp14.ExtensionDemo.Run();

        Console.WriteLine("\n--- LINQ Join ---");
        LinqJoin.LinqJoinDemo.Run();

        Console.WriteLine("\n--- LINQ on Employees ---");
        LinqEmployees.Run();

        Console.WriteLine("\n--- LINQ ---");
        LinqDemo.Run();

        Console.WriteLine("\n=== Intermediate Exercise 1: Inventory ===");
        IntermediateExercises.InventoryManagement.Run();

        Console.WriteLine("\n=== Intermediate Exercise 2: Departments ===");
        IntermediateExercises.DepartmentEmployees.Run();

        Console.WriteLine("\n=== Intermediate Exercise 3: Support System ===");
        IntermediateExercises.SupportSystem.Run();

        Console.WriteLine("\n=== Intermediate Exercise 4: Training Registration ===");
        IntermediateExercises.TrainingRegistration.Run();

        Console.WriteLine("\n--- SortedDictionary ---");
        SortedDictionaryDemo.Run();

        Console.WriteLine("--- Queue ---");
        QueueDemo.Run();

        Console.WriteLine("--- Stack ---");
        StackDemo.Run();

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

        // Last, because this one waits for keyboard input
        Console.WriteLine("\n--- Multiple catch blocks ---");
        MultipleCatchDemo.Run();
    }
}
