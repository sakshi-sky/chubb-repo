namespace CollectionExercises;

// Exercise 1: Student Names - List
class StudentList
{
    public static void Run()
    {
        List<string> students = new List<string>()
        {
            "Rahul", "Priya", "Arjun", "Sneha", "Kiran"
        };

        // 1. Add two new students
        students.Add("Amit");
        students.Add("Neha");

        // 2. Insert a student at index 2
        students.Insert(2, "Vikram");

        // 3. Remove "Arjun"
        students.Remove("Arjun");

        // 4. Replace "Priya" with "Anjali"
        int index = students.IndexOf("Priya");
        if (index != -1)
        {
            students[index] = "Anjali";
        }

        // 5. Check whether "Sneha" exists
        Console.WriteLine("Sneha exists: " + students.Contains("Sneha"));

        // 6. Sort alphabetically
        students.Sort();

        // 7. Display all students and the total count
        foreach (string student in students)
        {
            Console.WriteLine(student);
        }
        Console.WriteLine("Total students: " + students.Count);
    }
}
