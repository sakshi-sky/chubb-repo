using System;

class DeliveryDelegateDemo
{
    public delegate double DeliveryCharge(double distance);

    public static double StandardDelivery(double distance)
    {
        return distance * 10;
    }

    public static double ExpressDelivery(double distance)
    {
        return distance * 20;
    }

    public static void ProcessDelivery(double distance, DeliveryCharge calculate)
    {
        double charge = calculate(distance);

        Console.WriteLine("Delivery charge: " + charge);
    }

    public static void Run()
    {
        ProcessDelivery(15, StandardDelivery);

        ProcessDelivery(15, ExpressDelivery);
    }
}
