// OCP: Excel logic lives in its own class.
class ExcelReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating Excel report");
    }
}
