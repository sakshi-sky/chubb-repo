using ConsoleApp9;

class Program
{
    public static void Main(string[] args)
    {
        ReportService service = new ReportService();

        service.GenerateReport(new PdfReport());

        service.GenerateReport(new ExcelReport());

        // New addition
        service.GenerateReport(new CsvReport());

    }
}
