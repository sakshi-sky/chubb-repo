namespace AdvancedExercises.Exercise2;

// Exercise 2: Delivery Charges using Delegates
delegate int DeliveryCharge(int distance);

class DeliveryCharges
{
    // The three calculation methods
    static int Standard(int distance)
    {
        return distance * 10;
    }

    static int Express(int distance)
    {
        return distance * 20;
    }

    static int Premium(int distance)
    {
        return distance * 30;
    }

    // 1. Accepts the distance and a delegate
    static int CalculateDelivery(int distance, DeliveryCharge charge)
    {
        return charge(distance);
    }

    public static void Run()
    {
        int distance = 25;

        // 2. Charges for 25 km using the three methods
        Console.WriteLine($"Using methods, distance {distance} km:");
        Console.WriteLine($"  Standard: Rs {CalculateDelivery(distance, Standard)}");
        Console.WriteLine($"  Express: Rs {CalculateDelivery(distance, Express)}");
        Console.WriteLine($"  Premium: Rs {CalculateDelivery(distance, Premium)}");

        // 3. The same, with lambda expressions in place of the methods
        DeliveryCharge standard = d => d * 10;
        DeliveryCharge express = d => d * 20;
        DeliveryCharge premium = d => d * 30;

        // 4. Delivery type and the calculated charge
        Console.WriteLine($"Using lambda expressions, distance {distance} km:");
        Console.WriteLine($"  Standard delivery charge: Rs {CalculateDelivery(distance, standard)}");
        Console.WriteLine($"  Express delivery charge: Rs {CalculateDelivery(distance, express)}");
        Console.WriteLine($"  Premium delivery charge: Rs {CalculateDelivery(distance, premium)}");
    }
}
