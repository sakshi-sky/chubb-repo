// Pick an exercise by number, for example: dotnet run -- 2
var exercises = new (string Name, Func<Task> Run)[]
{
    ("Object mapping (Query<Book>)", () => { ObjectMappingExercise.Run(); return Task.CompletedTask; }),
    ("Read a book by ID", () => { ReadByIdExercise.Run(); return Task.CompletedTask; }),
    ("Insert and update", () => { InsertUpdateExercise.Run(); return Task.CompletedTask; }),
    ("Delete", () => { DeleteExercise.Run(); return Task.CompletedTask; }),
    ("Asynchronous operations", AsyncExercise.RunAsync),
};

string? choice = args.Length > 0 ? args[0] : null;
if (choice == null)
{
    for (int i = 0; i < exercises.Length; i++)
        Console.WriteLine($"{i + 1}. {exercises[i].Name}");
    Console.Write("Choose an exercise: ");
    choice = Console.ReadLine();
}

if (int.TryParse(choice, out int number) && number >= 1 && number <= exercises.Length)
{
    Console.WriteLine($"--- {exercises[number - 1].Name} ---");
    await exercises[number - 1].Run();
}
else
{
    Console.WriteLine("Enter a number from 1 to " + exercises.Length);
}
