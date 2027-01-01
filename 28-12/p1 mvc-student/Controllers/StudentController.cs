using Microsoft.AspNetCore.Mvc;
using MvcStudentDec28.Models;

public class StudentController : Controller
{
    public IActionResult Index()
    {
        Student student = new Student
        {
            Id = 101,
            Name = "Rahul",
            Course = "C#",
            Marks = 85
        };

        return View(student);
    }

    [HttpGet]
    public IActionResult Create()
    {
        return View();
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Create(Student student)
    {
        if (ModelState.IsValid)
        {
            return View("Details", student);
        }

        return View(student);
    }
}
