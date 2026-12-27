using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp14
{
    public static class StringExtensions
    {
        public static int WordCount(this string value)
        {
            return value.Split(' ',
                StringSplitOptions.RemoveEmptyEntries).Length;
        }
    }

    class ExtensionDemo
    {
        public static void Run()
        {
            string message = "Welcome to C Sharp programming";

            Console.WriteLine(message.ToUpper());

            // WordCount is our extension method, called like a built-in string method
            Console.WriteLine(message.WordCount());

            // Same call written as a normal static method
            Console.WriteLine("Word count (static call): " + StringExtensions.WordCount(message));

            // Extra spaces are ignored because of RemoveEmptyEntries
            Console.WriteLine("With extra spaces: " + "  hello   world  ".WordCount());
        }
    }
}
