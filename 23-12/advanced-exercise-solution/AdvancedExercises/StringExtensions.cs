namespace AdvancedExercises.Exercise5;

// Exercise 5: Extension Methods
public static class StringExtensions
{
    public static int WordCount(this string value)
    {
        return value.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
    }

    public static string ReverseText(this string value)
    {
        char[] letters = value.ToCharArray();
        Array.Reverse(letters);
        return new string(letters);
    }

    public static string RemoveSpaces(this string value)
    {
        return value.Replace(" ", "");
    }

    // Ignores spaces and upper or lower case
    public static bool IsPalindrome(this string value)
    {
        string cleaned = value.RemoveSpaces().ToLower();
        return cleaned == cleaned.ReverseText();
    }
}

class StringExtensionsDemo
{
    public static void Run()
    {
        string text = "Welcome to C Sharp";
        string word = "madam";

        Console.WriteLine($"Text: {text}");
        Console.WriteLine("WordCount: " + text.WordCount());
        Console.WriteLine("ReverseText: " + text.ReverseText());
        Console.WriteLine("RemoveSpaces: " + text.RemoveSpaces());
        Console.WriteLine("IsPalindrome: " + text.IsPalindrome());

        Console.WriteLine($"Word: {word}");
        Console.WriteLine("WordCount: " + word.WordCount());
        Console.WriteLine("ReverseText: " + word.ReverseText());
        Console.WriteLine("RemoveSpaces: " + word.RemoveSpaces());
        Console.WriteLine("IsPalindrome: " + word.IsPalindrome());
    }
}
