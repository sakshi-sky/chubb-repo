// SOLID - Single Responsibility Principle (SRP)
// This class has one job only: salary calculation.
// It does not save to the database and it does not send emails.
// If the salary rules change, this is the only class that changes.
class SalaryService
{
    public void CalculateSalary()
    {
        Console.WriteLine("Calculating salary");
    }
}
