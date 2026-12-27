using ConsoleApp1;

class Program
{
    public static void Main(string[] args)
    {
        Developer dev = new Developer();

        dev.Id = 101;
        dev.Name = "Rahul";
        dev.Salary = 60000;
        dev.ProgrammingLanguage = "C#";

        dev.DisplayDetails();
        dev.WriteCode();

        Console.WriteLine();

        Manager mgr = new Manager();

        mgr.Id = 102;
        mgr.Name = "Priya";
        mgr.Salary = 90000;
        mgr.TeamSize = 10;

        mgr.DisplayDetails();
        mgr.ManageTeam();
    }
}
