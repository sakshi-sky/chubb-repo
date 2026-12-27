// Abstract class: a base class that cannot be created with new.
// It can hold normal members (Title, DisplayTitle) and abstract members that every child must implement.
abstract class Report
{
    public string Title { get; set; } = "";

    public void DisplayTitle()
    {
        Console.WriteLine("Report: " + Title);
    }

    public abstract void Generate();
}

class PdfReportDoc : Report
{
    public override void Generate()
    {
        Console.WriteLine("Generating PDF report");
    }
}

class ExcelReportDoc : Report
{
    public override void Generate()
    {
        Console.WriteLine("Generating Excel report");
    }

    public static void Run()
    {
        // Report r = new Report();   // error CS0144: cannot create an instance of an abstract class

        Report rep1 = new PdfReportDoc();
        rep1.Title = "Employee Report";
        rep1.DisplayTitle();
        rep1.Generate();

        Report rep2 = new ExcelReportDoc();
        rep2.Title = "Attendance Report";
        rep2.DisplayTitle();
        rep2.Generate();
    }
}
