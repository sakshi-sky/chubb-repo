namespace OopExercises;

class Vehicle
{
    public string VehicleNumber { get; set; }
    public string Brand { get; set; }
    public string Model { get; set; }

    public Vehicle(string vehicleNumber, string brand, string model)
    {
        VehicleNumber = vehicleNumber;
        Brand = brand;
        Model = model;
    }

    public virtual void Start()
    {
        Console.WriteLine($"{Brand} {Model} ({VehicleNumber}) started");
    }
}

class Car : Vehicle
{
    public int NumberOfDoors { get; set; }

    public Car(string vehicleNumber, string brand, string model, int numberOfDoors)
        : base(vehicleNumber, brand, model)
    {
        NumberOfDoors = numberOfDoors;
    }

    public override void Start()
    {
        Console.WriteLine($"Car engine started - {Brand} {Model}, {NumberOfDoors} doors");
    }
}

class Bike : Vehicle
{
    public int EngineCapacity { get; set; }

    public Bike(string vehicleNumber, string brand, string model, int engineCapacity)
        : base(vehicleNumber, brand, model)
    {
        EngineCapacity = engineCapacity;
    }

    public override void Start()
    {
        Console.WriteLine($"Bike engine started - {Brand} {Model}, {EngineCapacity} cc");
    }
}

class Bus : Vehicle
{
    public int SeatingCapacity { get; set; }

    public Bus(string vehicleNumber, string brand, string model, int seatingCapacity)
        : base(vehicleNumber, brand, model)
    {
        SeatingCapacity = seatingCapacity;
    }

    public override void Start()
    {
        Console.WriteLine($"Bus engine started - {Brand} {Model}, {SeatingCapacity} seats");
    }
}
