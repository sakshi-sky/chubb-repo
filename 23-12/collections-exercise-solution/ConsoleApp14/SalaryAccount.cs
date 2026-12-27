// Encapsulation: the field is private, and the public property checks the value before storing it.
class SalaryAccount
{
    private decimal salary;

    public decimal Salary
    {
        get
        {
            return salary;
        }
        set
        {
            if (value >= 0)
            {
                salary = value;
            }
            else
            {
                Console.WriteLine("Invalid salary");
            }
        }
    }

    public static void Run()
    {
        SalaryAccount account = new SalaryAccount();

        Console.WriteLine(account.Salary);
        account.Salary = 70000;
        Console.WriteLine(account.Salary);
        account.Salary = -5000;
        Console.WriteLine(account.Salary);
    }
}
