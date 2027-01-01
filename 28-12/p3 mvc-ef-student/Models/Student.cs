using System.ComponentModel.DataAnnotations;

namespace MvcEfCoreStudent.Models
{
    public class Student
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Name is required")]
        [StringLength(50, MinimumLength = 3, ErrorMessage = "Name must be 3 to 50 characters")]
        public string Name { get; set; } = "";

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Enter a valid email address")]
        public string Email { get; set; } = "";

        [Required(ErrorMessage = "Course is required")]
        public string Course { get; set; } = "";

        [Range(0, 100, ErrorMessage = "Marks must be between 0 and 100")]
        public int Marks { get; set; }

        [DataType(DataType.Date)]
        [Display(Name = "Joined On")]
        public DateTime JoinedOn { get; set; } = DateTime.Today;
    }
}
