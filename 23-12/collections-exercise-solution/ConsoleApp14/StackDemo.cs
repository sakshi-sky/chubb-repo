using System;
using System.Collections.Generic;

class StackDemo
{
    public static void Run()
    {
        Stack<int> numbers = new Stack<int>();

        numbers.Push(10);
        numbers.Push(20);
        numbers.Push(30);
        numbers.Push(40);

        Console.WriteLine("Stack: " + string.Join(", ", numbers));

        Console.WriteLine("Peek: " + numbers.Peek()); // 40 -- read the element

        Console.WriteLine("After Peek: " + string.Join(", ", numbers));

        Console.WriteLine("Popped: " + numbers.Pop()); // 40 -- read the element and remove

        Console.WriteLine("After Pop: " + string.Join(", ", numbers));

        Console.WriteLine("Contains 20: " + numbers.Contains(20));

        Console.WriteLine("Count: " + numbers.Count);

        numbers.Push(50);

        Console.WriteLine("After Push: " + string.Join(", ", numbers));

        numbers.Clear();

        Console.WriteLine("After Clear - Count: " + numbers.Count);
    }


    // google --- amazon --- flipkart --- stackoverflow -- history object of browser
}
