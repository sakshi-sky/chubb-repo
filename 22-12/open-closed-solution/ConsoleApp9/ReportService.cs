using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp9
{
    // OCP: ReportService never changes when a new report type is added.
    // It works with the IReport interface, not with PDF, Excel or CSV directly.
    // A new report type is just a new class that implements IReport.
    class ReportService
    {
        public void GenerateReport(IReport report)
        {
            report.Generate();
        }
    }
}
