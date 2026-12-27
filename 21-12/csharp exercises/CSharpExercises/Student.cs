namespace CSharpExercises
{
    internal class Student
    {
        public int StudentId { get; set; }
        public string Name { get; set; } = "";
        public int Marks1 { get; set; }
        public int Marks2 { get; set; }
        public int Marks3 { get; set; }

        public int CalculateTotal()
        {
            return Marks1 + Marks2 + Marks3;
        }

        public double CalculateAverage()
        {
            return CalculateTotal() / 3.0;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Student Id: {StudentId}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Marks: {Marks1}, {Marks2}, {Marks3}");
            Console.WriteLine($"Total: {CalculateTotal()}");
            Console.WriteLine($"Average: {CalculateAverage():F2}");
        }
    }
}
