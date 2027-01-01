using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace JwtDemo.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ProductsController : ControllerBase
{
    [HttpGet]
    public IActionResult GetProducts()
    {
        var products = new[]
        {
            new { Id = 1, Name = "Laptop", Price = 55000, Stock = 10 },
            new { Id = 2, Name = "Mouse", Price = 800, Stock = 25 },
            new { Id = 3, Name = "Keyboard", Price = 1500, Stock = 15 }
        };

        return Ok(products);
    }
}
