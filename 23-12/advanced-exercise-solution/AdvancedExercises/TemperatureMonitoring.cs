namespace AdvancedExercises.Exercise3;

// Exercise 3: Temperature Monitoring using Events
class TemperatureSensor
{
    public int Temperature { get; private set; }

    // Raised whenever the temperature goes above 40
    public event Action<int>? TemperatureExceeded;

    public void UpdateTemperature(int temperature)
    {
        Temperature = temperature;
        Console.WriteLine($"Temperature updated to {temperature} C");

        if (temperature > 40)
        {
            TemperatureExceeded?.Invoke(temperature);
        }
    }
}

class TemperatureMonitoring
{
    // 1. First subscriber
    static void SendAlert(int temperature)
    {
        Console.WriteLine($"  ALERT: temperature {temperature} C is above 40 C");
    }

    // 2. Second subscriber
    static void LogTemperature(int temperature)
    {
        Console.WriteLine($"  LOG: high temperature {temperature} C recorded");
    }

    public static void Run()
    {
        TemperatureSensor sensor = new TemperatureSensor();

        // 3. Subscribe both methods
        sensor.TemperatureExceeded += SendAlert;
        sensor.TemperatureExceeded += LogTemperature;

        // 4. Test with 30, 38, 42 and 45
        sensor.UpdateTemperature(30);
        sensor.UpdateTemperature(38);
        sensor.UpdateTemperature(42);
        sensor.UpdateTemperature(45);

        // 5. Unsubscribe SendAlert
        sensor.TemperatureExceeded -= SendAlert;
        Console.WriteLine("SendAlert unsubscribed");

        // 6. Update to 50: only LogTemperature runs now
        sensor.UpdateTemperature(50);
    }
}
