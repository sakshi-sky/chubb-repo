using System;
using System.Collections.Generic;
using System.Linq;

class LinqDemo
{
    public static void Run()
    {
        List<int> numbers = new List<int>()
        {
            40, 10, 30, 20, 50, 20, 60
        };

        // 1. Where - Filter elements -- Language Integrated Query -- LINQ
        var filtered = numbers.Where(n => n > 30);
        Console.WriteLine("Filtered: " + string.Join(", ", filtered));

        // 2. Select - Transform elements
        var squares = numbers.Select(n => n * n);
        Console.WriteLine("Squares: " + string.Join(", ", squares));

        // 3. OrderBy - Ascending order
        var ascending = numbers.OrderBy(n => n);
        Console.WriteLine("Ascending: " + string.Join(", ", ascending));

        // 4. OrderByDescending - Descending order
        var descending = numbers.OrderByDescending(n => n);
        Console.WriteLine("Descending: " + string.Join(", ", descending));

        // 5. Distinct - Remove duplicates from result
        var unique = numbers.Distinct();
        Console.WriteLine("Unique: " + string.Join(", ", unique));

        // 6. Aggregate operations
        Console.WriteLine("Count: " + numbers.Count());
        Console.WriteLine("Sum: " + numbers.Sum());
        Console.WriteLine("Average: " + numbers.Average());
        Console.WriteLine("Maximum: " + numbers.Max());
        Console.WriteLine("Minimum: " + numbers.Min());

        // 7. First matching element
        Console.WriteLine("First match: " + numbers.First(n => n > 25));

        // 8. Last element
        Console.WriteLine("Last: " + numbers.Last());

        // 9. Any - Check if at least one element matches
        Console.WriteLine("Any above 50: " + numbers.Any(n => n > 50));

        // 10. All - Check if every element matches
        Console.WriteLine("All above 0: " + numbers.All(n => n > 0));

        // 11. Take - Retrieve first 3 elements
        var firstThree = numbers.Take(3);
        Console.WriteLine("Take: " + string.Join(", ", firstThree));

        // 12. Skip - Skip first 3 elements
        var remaining = numbers.Skip(3);
        Console.WriteLine("Skip: " + string.Join(", ", remaining));

        // 13. Combine multiple operations
        var result = numbers
            .Where(n => n > 20)
            .OrderByDescending(n => n)
            .Take(3);

        Console.WriteLine("Combined: " + string.Join(", ", result));
    }
}
