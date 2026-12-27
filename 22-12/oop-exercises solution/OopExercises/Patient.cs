namespace OopExercises;

class Patient
{
    private int age;

    public int PatientId { get; set; }
    public string Name { get; set; } = "";

    public int Age
    {
        get { return age; }
        set
        {
            if (value < 0 || value > 120)
            {
                throw new ArgumentOutOfRangeException(nameof(Age), "Age must be between 0 and 120");
            }
            age = value;
        }
    }

    public int NumberOfDays { get; set; }
    public double ChargePerDay { get; set; }

    public Patient()
    {
    }

    public Patient(int patientId, string name, int age, int numberOfDays, double chargePerDay)
    {
        PatientId = patientId;
        Name = name;
        Age = age;
        NumberOfDays = numberOfDays;
        ChargePerDay = chargePerDay;
    }

    public double CalculateBill()
    {
        return NumberOfDays * ChargePerDay;
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"Patient Id : {PatientId}");
        Console.WriteLine($"Name       : {Name}");
        Console.WriteLine($"Age        : {Age}");
        Console.WriteLine($"Days       : {NumberOfDays}");
        Console.WriteLine($"Per day    : {ChargePerDay:F2}");
        Console.WriteLine($"Total bill : {CalculateBill():F2}");
    }
}
