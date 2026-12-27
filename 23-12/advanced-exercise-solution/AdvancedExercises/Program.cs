using AdvancedExercises.Exercise1;
using AdvancedExercises.Exercise2;
using AdvancedExercises.Exercise3;
using AdvancedExercises.Exercise4;
using AdvancedExercises.Exercise5;
using AdvancedExercises.Exercise6;
using AdvancedExercises.Exercise7;

Console.WriteLine("=== Exercise 1: Product Inventory using LINQ ===");
ProductInventory.Run();

Console.WriteLine("\n=== Exercise 2: Delivery Charges using Delegates ===");
DeliveryCharges.Run();

Console.WriteLine("\n=== Exercise 3: Temperature Monitoring using Events ===");
TemperatureMonitoring.Run();

Console.WriteLine("\n=== Exercise 4: LINQ Joins ===");
StudentCourseJoins.Run();

Console.WriteLine("\n=== Exercise 5: Extension Methods ===");
StringExtensionsDemo.Run();

Console.WriteLine("\n=== Exercise 6: Ticket Classification ===");
TicketClassification.Run();

// Last, because it waits for keyboard input
Console.WriteLine("\n=== Exercise 7: Order Processing ===");
OrderProcessing.Run();
