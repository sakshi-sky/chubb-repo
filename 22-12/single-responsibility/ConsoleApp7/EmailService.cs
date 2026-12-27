// SOLID - Single Responsibility Principle (SRP)
// This class has one job only: sending emails.
// It does not calculate salary and it does not touch the database.
// If the email logic changes, this is the only class that changes.
class EmailService
{
    public void SendEmail()
    {
        Console.WriteLine("Sending email");
    }
    // Draft Email
    // Get Email Approval.
}
