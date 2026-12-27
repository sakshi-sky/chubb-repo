// SOLID - Single Responsibility Principle (SRP)
// This class has one job only: talking to the database for employee data.
// It does not calculate salary and it does not send emails.
// If the database logic changes, this is the only class that changes.
class EmployeeRepository
{
    public void Save()
    {
        Console.WriteLine("Saving employee to database");
    }

    // Update, Delete data
    // execute a sp
    // execute a function
}
