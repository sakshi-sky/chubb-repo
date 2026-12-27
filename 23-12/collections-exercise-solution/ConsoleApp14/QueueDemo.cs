using System;
using System.Collections.Generic;

class QueueDemo
{
    public static void Run()
    {
        Queue<int> numbers = new Queue<int>();

        // Add elements
        numbers.Enqueue(10);
        numbers.Enqueue(20);
        numbers.Enqueue(30);
        numbers.Enqueue(40);

        Console.WriteLine("Queue: " + string.Join(", ", numbers));

        // Read first element
        Console.WriteLine("Peek: " + numbers.Peek());

        // Remove first element
        Console.WriteLine("Removed: " + numbers.Dequeue());

        Console.WriteLine("Queue: " + string.Join(", ", numbers));

        // Search
        Console.WriteLine("Contains 20: " + numbers.Contains(20));

        // Count
        Console.WriteLine("Count: " + numbers.Count);

        // Add another element
        numbers.Enqueue(50);

        Console.WriteLine("Queue: " + string.Join(", ", numbers));

        // Clear
        numbers.Clear();

        Console.WriteLine("Count: " + numbers.Count);
    }
}
