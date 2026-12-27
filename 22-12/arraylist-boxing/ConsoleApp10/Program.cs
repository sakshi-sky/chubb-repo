using System.Collections;

class Program
{
    public static void Main(string[] args)
    {
        ArrayList items = new ArrayList();

        items.Add(100);
        items.Add(200);
        items.Add("Rahul");

        // Unboxing
        int first = (int)items[0];
        int second = (int)items[1];

        // Reference type casting
        string name = (string)items[2];

        Console.WriteLine(first + second);
        Console.WriteLine(name);
    }
}
