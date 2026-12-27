using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    class Manager : Employee
    {
        public int TeamSize { get; set; }

        public void ManageTeam()
        {
            Console.WriteLine(
                $"{Name} manages {TeamSize} employees"
            );
        }
    }
}
