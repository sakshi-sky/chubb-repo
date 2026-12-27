// OCP: CSV logic lives in its own class.
// A new report type (XML, JSON...) is just a new class that implements IReport.
// The existing classes are not edited, so the code is open for extension and closed for modification.
class CsvReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating CSV report");
    }
}
