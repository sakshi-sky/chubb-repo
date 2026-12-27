namespace IntermediateExercises;

// Exercise 4: Training Registration System - Dictionary<string, HashSet<string>>
class TrainingRegistration
{
    static List<string> Sorted(HashSet<string> set)
    {
        List<string> list = new List<string>(set);
        list.Sort();
        return list;
    }

    static void Register(Dictionary<string, HashSet<string>> courses, string course, string person)
    {
        if (!courses.TryGetValue(course, out HashSet<string>? participants))
        {
            Console.WriteLine($"Cannot register {person}: course {course} does not exist");
            return;
        }
        // HashSet.Add returns false when the name is already there
        if (participants.Add(person))
        {
            Console.WriteLine($"{person} registered for {course}");
        }
        else
        {
            Console.WriteLine($"{person} is already registered for {course}");
        }
    }

    static void Unregister(Dictionary<string, HashSet<string>> courses, string course, string person)
    {
        if (!courses.TryGetValue(course, out HashSet<string>? participants))
        {
            Console.WriteLine($"Cannot remove {person}: course {course} does not exist");
            return;
        }
        if (participants.Remove(person))
        {
            Console.WriteLine($"{person} removed from {course}");
        }
        else
        {
            Console.WriteLine($"{person} is not registered for {course}");
        }
    }

    public static void Run()
    {
        Dictionary<string, HashSet<string>> courses = new Dictionary<string, HashSet<string>>()
        {
            { "C#", new HashSet<string> { "Rahul", "Priya", "Amit" } },
            { "Angular", new HashSet<string> { "Priya", "Sneha", "Rahul" } },
            { "SQL", new HashSet<string> { "Amit", "Kiran", "Sneha" } }
        };

        // 1. Register a new participant for an existing course
        Register(courses, "C#", "Kiran");
        Register(courses, "Java", "Kiran");   // missing course

        // 2. Prevent duplicate registrations within a course
        Register(courses, "C#", "Rahul");

        // 3. Remove a participant from a course
        Unregister(courses, "SQL", "Amit");
        Unregister(courses, "SQL", "Neha");   // not registered

        // 4. All unique participants across the courses
        HashSet<string> everyone = new HashSet<string>();
        foreach (var course in courses)
        {
            everyone.UnionWith(course.Value);
        }
        Console.WriteLine("All unique participants: " + string.Join(", ", Sorted(everyone)));

        // 5. Participants attending both C# and Angular
        HashSet<string> both = new HashSet<string>(courses["C#"]);
        both.IntersectWith(courses["Angular"]);
        Console.WriteLine("In both C# and Angular: " + string.Join(", ", Sorted(both)));

        // 6. Participants attending all three courses
        HashSet<string> all = new HashSet<string>(courses["C#"]);
        all.IntersectWith(courses["Angular"]);
        all.IntersectWith(courses["SQL"]);
        Console.WriteLine("In all three courses: " + (all.Count == 0 ? "None" : string.Join(", ", Sorted(all))));

        // 7. Course-wise participant count
        foreach (var course in courses)
        {
            Console.WriteLine($"{course.Key}: {course.Value.Count} participants");
        }

        // 8. Total number of unique participants
        Console.WriteLine("Total unique participants: " + everyone.Count);
    }
}
