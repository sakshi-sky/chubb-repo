using Microsoft.AspNetCore.Mvc;

namespace MvcPractice.Controllers
{
    public class MovieController : Controller
    {
        // Action 1: movie details passed with ViewData
        public IActionResult Index()
        {
            ViewData["MovieName"] = "Interstellar";
            ViewData["Director"] = "Christopher Nolan";
            ViewData["Genre"] = "Science Fiction";
            ViewData["Duration"] = "169 minutes";
            ViewData["ReleaseYear"] = 2014;

            return View();
        }

        // Action 2: list of five movie names passed with ViewBag
        public IActionResult Recommendations()
        {
            ViewBag.Movies = new List<string>
            {
                "Inception",
                "The Martian",
                "Gravity",
                "Arrival",
                "Blade Runner 2049"
            };

            return View();
        }
    }
}
