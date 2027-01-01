using Microsoft.AspNetCore.Mvc;
using MvcPractice.Models;

namespace MvcPractice.Controllers
{
    public class VehicleController : Controller
    {
        // All vehicles
        public IActionResult Index()
        {
            List<Vehicle> vehicles = VehicleData.GetAll();

            return View(vehicles);
        }

        // Only vehicles priced above 200000
        public IActionResult Expensive()
        {
            List<Vehicle> vehicles = VehicleData.GetAll()
                .Where(v => v.Price > 200000)
                .ToList();

            ViewBag.TotalVehicles = VehicleData.GetAll().Count;

            return View(vehicles);
        }
    }
}
