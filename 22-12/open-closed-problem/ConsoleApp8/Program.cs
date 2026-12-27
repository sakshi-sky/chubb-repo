class Program
{
    public static void Main(string[] args)
    {
        // Before: one class with if / else if
        ReportService reportService = new ReportService();

        reportService.Generate("PDF");
        reportService.Generate("Excel");
        reportService.Generate("CSV");

        Console.WriteLine();

        // After: one class per report type
        IReport[] reports = { new PdfReport(), new ExcelReport(), new CsvReport() };

        foreach (IReport report in reports)
        {
            report.Generate();
        }
    }
}
