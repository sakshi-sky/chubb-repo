using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    class Developer : Employee
    {
        public string ProgrammingLanguage { get; set; } = "";

        public void WriteCode()
        {
            Console.WriteLine(
                $"{Name} is writing {ProgrammingLanguage} code"
            );
        }
    }
}
