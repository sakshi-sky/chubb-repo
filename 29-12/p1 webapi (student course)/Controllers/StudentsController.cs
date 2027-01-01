using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApiStudentCourseDec29.Data;
using WebApiStudentCourseDec29.Models;

namespace WebApiStudentCourseDec29.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public StudentsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Students
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Student>>> GetStudents()
        {
            return await _context.Students.ToListAsync();
        }

        // GET: api/Students/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Student>> GetStudent(int id)
        {
            var student = await _context.Students.FindAsync(id);

            if (student == null)
            {
                return NotFound();
            }

            return student;
        }

        // GET: api/Students/eager/5
        // Eager loading: Include brings the student and the course in one query (one JOIN)
        [HttpGet("eager/{id}")]
        public async Task<IActionResult> EagerLoading(int id)
        {
            var student = await _context.Students
                .Include(s => s.Course)
                .FirstOrDefaultAsync(s => s.ID == id);

            if (student == null)
                return NotFound();

            return Ok(new
            {
                student.ID,
                student.FirstName,
                CourseName = student.Course?.Name
            });
        }

        // GET: api/Students/lazy/5
        // Lazy loading: only the student is read first, the course is read when student.Course is used
        [HttpGet("lazy/{id}")]
        public async Task<IActionResult> LazyLoading(int id)
        {
            var student = await _context.Students
                .FirstOrDefaultAsync(s => s.ID == id);

            if (student == null)
                return NotFound();

            Console.WriteLine("Student loaded");

            Console.WriteLine("Accessing Course now...");

            var courseName = student.Course?.Name;

            return Ok(new
            {
                student.ID,
                student.FirstName,
                CourseName = courseName
            });
        }

        // POST: api/Students
        [HttpPost]
        public async Task<ActionResult<Student>> PostStudent(Student student)
        {
            if (student.CourseId != null && !await _context.Courses.AnyAsync(c => c.Id == student.CourseId))
            {
                return BadRequest("Course not found");
            }

            _context.Students.Add(student);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetStudent), new { id = student.ID }, student);
        }

        // PUT: api/Students/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutStudent(int id, Student student)
        {
            if (id != student.ID)
            {
                return BadRequest();
            }

            if (!await _context.Students.AnyAsync(s => s.ID == id))
            {
                return NotFound();
            }

            if (student.CourseId != null && !await _context.Courses.AnyAsync(c => c.Id == student.CourseId))
            {
                return BadRequest("Course not found");
            }

            _context.Entry(student).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Students/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteStudent(int id)
        {
            var student = await _context.Students.FindAsync(id);
            if (student == null)
            {
                return NotFound();
            }

            _context.Students.Remove(student);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
