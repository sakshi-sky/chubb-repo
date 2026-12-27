class Engine
{
    public void Start()
    {
        Console.WriteLine("Engine started");
    }

    public void Stop()
    {
        Console.WriteLine("Engine stopped");
    }
}

class Car
{
    private Engine engine = new Engine();

    public void StartCar()
    {
        engine.Start();

        Console.WriteLine("Car started");
    }

    public void StopCar()
    {
        engine.Stop();

        Console.WriteLine("Car stopped");
    }
}
