// OCP: PDF logic lives in its own class.
class PdfReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating PDF report");
    }
}
