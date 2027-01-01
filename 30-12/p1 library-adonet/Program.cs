// Pick an exercise by number, for example: dotnet run -- 2
var exercises = new (string Name, Action Run)[]
{
    ("Connection (open and close)", ConnectionExercise.Run),
    ("Read all books", ReadBooksExercise.Run),
    ("Filter by category", FilterBooksExercise.Run),
    ("Insert a book", InsertBookExercise.Run),
    ("Update and delete the new book", UpdateDeleteExercise.Run),
    ("Count books (ExecuteScalar)", CountBooksExercise.Run),
    ("Borrow with a transaction", BorrowTransactionExercise.Run),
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
    exercises[number - 1].Run();
}
else
{
    Console.WriteLine("Enter a number from 1 to " + exercises.Length);
}
