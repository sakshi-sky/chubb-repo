using OopExercises;

class Program
{
    public static void Main(string[] args)
    {
        Exercise1();
        Exercise2();
        Exercise3();
        Exercise4();
        Exercise5();
    }

    static void Exercise1()
    {
        Console.WriteLine("=== Exercise 1: Hospital Patient Management ===");

        Patient p1 = new Patient(1, "Rahul", 34, 3, 2500);
        Patient p2 = new Patient(2, "Priya", 28, 5, 3000);

        Patient p3 = new Patient();
        p3.PatientId = 3;
        p3.Name = "Anjali";
        p3.Age = 61;
        p3.NumberOfDays = 2;
        p3.ChargePerDay = 4000;

        p1.DisplayDetails();
        Console.WriteLine();
        p2.DisplayDetails();
        Console.WriteLine();
        p3.DisplayDetails();

        try
        {
            p3.Age = 150;
        }
        catch (ArgumentOutOfRangeException ex)
        {
            Console.WriteLine();
            Console.WriteLine("Invalid age rejected: " + ex.Message);
        }
        Console.WriteLine();
    }

    static void Exercise2()
    {
        Console.WriteLine("=== Exercise 2: Warehouse Inventory ===");

        Inventory item = new Inventory(101, "Keyboard", 20);
        item.DisplayStock();

        item.AddStock(10);
        item.DisplayStock();

        item.RemoveStock(5);
        item.DisplayStock();

        item.AddStock(0);
        item.RemoveStock(-3);
        item.RemoveStock(100);
        item.DisplayStock();

        // item.AvailableQuantity = 500;   // error: AvailableQuantity is read-only from outside
        Console.WriteLine();
    }

    static void Exercise3()
    {
        Console.WriteLine("=== Exercise 3: Transport Management ===");

        Vehicle[] vehicles =
        {
            new Car("MH12AB1234", "Honda", "City", 4),
            new Bike("MH14CD5678", "Yamaha", "R15", 155),
            new Bus("MH01EF9012", "Volvo", "9400", 50)
        };

        foreach (Vehicle vehicle in vehicles)
        {
            vehicle.Start();
        }
        Console.WriteLine();
    }

    static void Exercise4()
    {
        Console.WriteLine("=== Exercise 4: Shape Calculator ===");

        Shape[] shapes =
        {
            new Rectangle(5, 3),
            new Circle(4),
            new Square(6)
        };

        foreach (Shape shape in shapes)
        {
            Console.WriteLine($"{shape.GetType().Name}: Area = {shape.CalculateArea():F2}, Perimeter = {shape.CalculatePerimeter():F2}");
        }

        // Shape s = new Shape();   // error CS0144: Cannot create an instance of the abstract type Shape
        Console.WriteLine();
    }

    static void Exercise5()
    {
        Console.WriteLine("=== Exercise 5: File Storage System ===");

        FileManager manager = new FileManager();

        IFileStorage local = new LocalFileStorage();
        IFileStorage azure = new AzureFileStorage();
        IFileStorage aws = new AwsFileStorage();

        manager.Upload(local, "notes.txt");
        manager.Upload(azure, new string[] { "report.pdf", "photo.png" });
        manager.Upload(aws, new string[] { "a.csv", "b.csv", "c.csv" });

        local.Delete("notes.txt");
    }
}
