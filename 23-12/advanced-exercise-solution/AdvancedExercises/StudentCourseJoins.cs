namespace AdvancedExercises.Exercise4;

// Exercise 4: LINQ Joins - Students and Courses
class Student
{
    public int StudentId { get; set; }
    public string Name { get; set; } = "";
    public int CourseId { get; set; }
}

class Course
{
    public int CourseId { get; set; }
    public string CourseName { get; set; } = "";
}

class StudentCourseJoins
{
    public static void Run()
    {
        List<Student> students = new List<Student>()
        {
            new Student { StudentId = 101, Name = "Rahul", CourseId = 1 },
            new Student { StudentId = 102, Name = "Priya", CourseId = 2 },
            new Student { StudentId = 103, Name = "Amit", CourseId = 1 },
            new Student { StudentId = 104, Name = "Sneha", CourseId = 3 },
            new Student { StudentId = 105, Name = "Kiran", CourseId = 5 }
        };

        List<Course> courses = new List<Course>()
        {
            new Course { CourseId = 1, CourseName = "C#" },
            new Course { CourseId = 2, CourseName = "Angular" },
            new Course { CourseId = 3, CourseName = "SQL" },
            new Course { CourseId = 4, CourseName = "Python" }
        };

        // 1. Inner join: only students that have a matching course
        Console.WriteLine("Inner join:");
        var inner = from s in students
                    join c in courses on s.CourseId equals c.CourseId
                    select new { s.Name, c.CourseName };

        foreach (var item in inner)
        {
            Console.WriteLine($"  {item.Name} - {item.CourseName}");
        }

        // 2 and 3. Left join: all students, "Not Assigned" when there is no course
        Console.WriteLine("Left join:");
        var left = from s in students
                   join c in courses on s.CourseId equals c.CourseId into matched
                   from c in matched.DefaultIfEmpty()
                   select new { s.Name, CourseName = c == null ? "Not Assigned" : c.CourseName };

        foreach (var item in left)
        {
            Console.WriteLine($"  {item.Name} - {item.CourseName}");
        }

        // 4. Group students by CourseId and show the count
        Console.WriteLine("Students per CourseId:");
        foreach (var group in students.GroupBy(s => s.CourseId))
        {
            Console.WriteLine($"  CourseId {group.Key}: {group.Count()} student(s)");
        }
    }
}
