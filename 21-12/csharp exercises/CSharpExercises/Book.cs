namespace CSharpExercises
{
    internal class Book
    {
        public int BookId { get; set; }
        public string Title { get; set; } = "";
        public string Author { get; set; } = "";
        public bool IsAvailable { get; set; } = true;

        // mark the book as unavailable, only if it is available
        public void BorrowBook()
        {
            if (IsAvailable)
            {
                IsAvailable = false;
                Console.WriteLine($"'{Title}' has been borrowed.");
            }
            else
            {
                Console.WriteLine($"'{Title}' is not available right now.");
            }
        }

        public void ReturnBook()
        {
            IsAvailable = true;
            Console.WriteLine($"'{Title}' has been returned.");
        }

        public void DisplayDetails()
        {
            string status = IsAvailable ? "Available" : "Borrowed";
            Console.WriteLine($"Book {BookId}: {Title} by {Author} - {status}");
        }
    }
}
