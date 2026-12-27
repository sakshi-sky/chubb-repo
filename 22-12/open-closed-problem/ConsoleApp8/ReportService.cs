// SOLID - Open/Closed Principle (OCP): this is the WRONG way, shown to see the problem.
// A class should be open for extension but closed for modification.
// Here every new report type means editing Generate() again.
class ReportService
{
    public void Generate(string reportType)
    {
        if (reportType == "PDF")
        {
            Console.WriteLine("Generating PDF report");
        }
        else if (reportType == "Excel")
        {
            Console.WriteLine("Generating Excel report");
        }
        // for adding new functionality you change the code -- breaks the OCP
        else if (reportType == "CSV")
        {
            Console.WriteLine("Generating CSV report");
        }
    }
}
