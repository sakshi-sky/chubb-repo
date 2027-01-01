using System.Text.Json.Serialization;

namespace WebApiStudentCourseDec29.Models
{
    public class Course
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public int DurationInMonths { get; set; }

        // One course has many students. Hidden in the JSON so Student -> Course -> Students does not loop.
        [JsonIgnore]
        public virtual ICollection<Student> Students { get; set; } = new List<Student>();
    }
}
