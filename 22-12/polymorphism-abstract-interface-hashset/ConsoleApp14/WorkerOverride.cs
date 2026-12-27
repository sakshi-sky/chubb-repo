// Method overriding (dynamic, run-time polymorphism).
// The base method is marked virtual, the child method is marked override.
// Which Work() runs depends on the object created, not on the type of the variable.
class Worker
{
    public virtual void Work()
    {
        Console.WriteLine("Employee is working");
    }
}

class Programmer : Worker
{
    public override void Work()
    {
        Console.WriteLine("Developer is working");
    }

    public static void Run()
    {
        Programmer p1 = new Programmer();
        Worker w2 = new Worker();
        Worker w3 = new Programmer();   // base type variable, child object

        p1.Work();
        w2.Work();
        w3.Work();                      // prints "Developer is working"
    }
}
