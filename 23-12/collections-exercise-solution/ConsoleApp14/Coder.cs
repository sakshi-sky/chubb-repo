// Constructor chaining with base: the child passes the common value up to the parent constructor.
class Person
{
    public string Name { get; set; }

    public Person(string name)
    {
        Name = name;
        Console.WriteLine("Person constructor " + Name);
    }
}

class Coder : Person
{
    public Coder(string name) : base(name)
    {
        Console.WriteLine("Coder constructor " + Name);
    }

    public static void Run()
    {
        Coder coder = new Coder("Rahul");
        Console.WriteLine(coder.Name);
    }
}
