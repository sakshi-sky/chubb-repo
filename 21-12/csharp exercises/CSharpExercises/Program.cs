using CSharpExercises;

public class Program
{
    public static void Main() // entry point of the app
    {
        // Exercise 1: Student Management
        Console.WriteLine("Exercise 1: Student Management");

        Student s1 = new Student();
        s1.StudentId = 101;
        s1.Name = "Rohit";
        s1.Marks1 = 78;
        s1.Marks2 = 85;
        s1.Marks3 = 92;

        Student s2 = new Student();
        s2.StudentId = 102;
        s2.Name = "Anjali";
        s2.Marks1 = 66;
        s2.Marks2 = 71;
        s2.Marks3 = 80;

        s1.DisplayDetails();
        Console.WriteLine();
        s2.DisplayDetails();

        // Exercise 2: Rectangle
        Console.WriteLine();
        Console.WriteLine("Exercise 2: Rectangle");

        Rectangle r1 = new Rectangle();
        r1.Length = 10;
        r1.Width = 5;

        Rectangle r2 = new Rectangle();
        r2.Length = 7.5;
        r2.Width = 4;

        Console.WriteLine($"Rectangle 1: area = {r1.CalculateArea()}, perimeter = {r1.CalculatePerimeter()}");
        Console.WriteLine($"Rectangle 2: area = {r2.CalculateArea()}, perimeter = {r2.CalculatePerimeter()}");

        // Exercise 3: Vehicle Management
        Console.WriteLine();
        Console.WriteLine("Exercise 3: Vehicle Management");

        Vehicle v1 = new Vehicle();
        v1.RegistrationNumber = "KA01AB1234";
        v1.Brand = "Honda";
        v1.Model = "City";

        Vehicle v2 = new Vehicle();
        v2.RegistrationNumber = "MH12XY9876";
        v2.Brand = "Yamaha";
        v2.Model = "R15";
        v2.Speed = 40;

        v1.Accelerate(60);
        v1.Brake(25);
        v2.Accelerate(30);
        v2.Brake(100); // more than the current speed, so it stops at 0

        v1.DisplayDetails();
        v2.DisplayDetails();

        // Exercise 4: Library Management
        Console.WriteLine();
        Console.WriteLine("Exercise 4: Library Management");

        Book b1 = new Book();
        b1.BookId = 1;
        b1.Title = "Wings of Fire";
        b1.Author = "A. P. J. Abdul Kalam";

        Book b2 = new Book();
        b2.BookId = 2;
        b2.Title = "The Alchemist";
        b2.Author = "Paulo Coelho";

        Book b3 = new Book();
        b3.BookId = 3;
        b3.Title = "Malgudi Days";
        b3.Author = "R. K. Narayan";

        b1.BorrowBook();
        b1.BorrowBook(); // already borrowed
        b2.BorrowBook();
        b2.ReturnBook();

        b1.DisplayDetails();
        b2.DisplayDetails();
        b3.DisplayDetails();

        // Exercise 5: Hotel Room Management
        Console.WriteLine();
        Console.WriteLine("Exercise 5: Hotel Room Management");

        HotelRoom room1 = new HotelRoom();
        room1.RoomNumber = 101;
        room1.RoomType = "Deluxe";
        room1.PricePerNight = 3500;

        HotelRoom room2 = new HotelRoom();
        room2.RoomNumber = 202;
        room2.RoomType = "Suite";
        room2.PricePerNight = 7200;

        room1.CheckIn();
        room1.CheckIn(); // already occupied
        Console.WriteLine($"Bill for 3 nights in room {room1.RoomNumber}: Rs. {room1.CalculateBill(3):F2}");
        room1.DisplayDetails();
        room1.CheckOut();

        room2.CheckIn();
        Console.WriteLine($"Bill for 2 nights in room {room2.RoomNumber}: Rs. {room2.CalculateBill(2):F2}");
        room2.DisplayDetails();
        room2.CheckOut();
        room2.DisplayDetails();
    }
}
