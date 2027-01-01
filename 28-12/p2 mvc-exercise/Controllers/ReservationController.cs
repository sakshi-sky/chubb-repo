using Microsoft.AspNetCore.Mvc;

namespace MvcPractice.Controllers
{
    public class ReservationController : Controller
    {
        // Page with links that start a booking in three different ways
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult Book(string mode = "plain")
        {
            TempData["Message"] = "Your booking is confirmed";
            ViewData["Hotel"] = "Grand Palace";
            ViewBag.RoomType = "Deluxe Suite";

            // All three values are set. The redirect starts a new request,
            // so only TempData can reach the next action.
            return mode switch
            {
                "keep" => RedirectToAction("ConfirmationKeep"),
                "peek" => RedirectToAction("ConfirmationPeek"),
                _ => RedirectToAction("Confirmation")
            };
        }

        // Plain read: the message is removed once it has been read
        public IActionResult Confirmation()
        {
            ViewBag.Mode = "Plain read. TempData is removed after this request.";
            ViewBag.Message = TempData["Message"];

            return View("Confirmation");
        }

        // Keep(): the message is marked to stay for one more request
        public IActionResult ConfirmationKeep()
        {
            ViewBag.Mode = "Read, then TempData.Keep(). The message stays after a refresh.";
            ViewBag.Message = TempData["Message"];
            TempData.Keep("Message");

            return View("Confirmation");
        }

        // Peek(): reads the message without marking it as read
        public IActionResult ConfirmationPeek()
        {
            ViewBag.Mode = "TempData.Peek(). The message stays after a refresh.";
            ViewBag.Message = TempData.Peek("Message");

            return View("Confirmation");
        }
    }
}
