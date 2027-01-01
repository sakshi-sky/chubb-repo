namespace WebApiStudentCourseDec29.Models
{
    public class Student
    {
        public int ID { get; set; }
        public string FirstName { get; set; } = "";
        public string LastName { get; set; } = "";
        public string Address { get; set; } = "";
        public int PhoneNumber { get; set; }

        public int? CourseId { get; set; }

        public virtual Course? Course { get; set; }
    }
}
