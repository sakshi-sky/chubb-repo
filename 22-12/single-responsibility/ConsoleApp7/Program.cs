class Program
{
    public static void Main(string[] args)
    {
        SalaryService salaryService = new SalaryService();
        EmployeeRepository repository = new EmployeeRepository();
        EmailService emailService = new EmailService();

        salaryService.CalculateSalary();
        repository.Save();
        emailService.SendEmail();
    }
}
