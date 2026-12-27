// Interface: a contract. A class that implements it must provide every member.
// An interface cannot be created with new, but an interface variable can hold an object of an implementing class.
// A class can inherit only one class, but it can implement many interfaces.
interface INotification
{
    void Send(string message);
}

class EmailNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine($"Email sent: {message}");
    }
}

class SmsNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine($"SMS sent: {message}");
    }
}

class WhatsAppNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine($"WhatsApp sent: {message}");
    }
}

interface ICamera
{
    void TakePhoto();
}

interface IPhone
{
    void MakeCall();
}

class Smartphone : ICamera, IPhone
{
    public void TakePhoto()
    {
        Console.WriteLine("Taking photo");
    }

    public void MakeCall()
    {
        Console.WriteLine("Making call");
    }

    public static void Run()
    {
        INotification[] notifications =
        {
            new EmailNotification(),
            new SmsNotification(),
            new WhatsAppNotification()
        };

        foreach (INotification notification in notifications)
        {
            notification.Send("Hi Rahul");
        }

        Smartphone phone = new Smartphone();
        phone.TakePhoto();
        phone.MakeCall();
    }
}
