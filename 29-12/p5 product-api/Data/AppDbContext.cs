using Microsoft.EntityFrameworkCore;
using ProductAPI.Models;

namespace ProductAPI.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Product> Products { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>()
            .Property(p => p.Price)
            .HasPrecision(18, 2);

        // Starting data: 9 products in 3 categories, thumbnails copied from the reference API (dummyjson.com)
        modelBuilder.Entity<Product>().HasData(
            new Product { Id = 1, Title = "iPhone 5s", Description = "The iPhone 5s is a classic smartphone known for its compact design and advanced features during its release. While it's an older model, it still provides a reliable user experience.", Category = "smartphones", Price = 199.99m, Stock = 25, Thumbnail = "https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/thumbnail.webp" },
            new Product { Id = 2, Title = "iPhone 6", Description = "The iPhone 6 is a stylish and capable smartphone with a larger display and improved performance. It introduced new features and design elements, making it a popular choice in its time.", Category = "smartphones", Price = 299.99m, Stock = 60, Thumbnail = "https://cdn.dummyjson.com/product-images/smartphones/iphone-6/thumbnail.webp" },
            new Product { Id = 3, Title = "iPhone 13 Pro", Description = "The iPhone 13 Pro is a cutting-edge smartphone with a powerful camera system, high-performance chip, and stunning display. It offers advanced features for users who demand top-notch technology.", Category = "smartphones", Price = 1099.99m, Stock = 56, Thumbnail = "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp" },
            new Product { Id = 4, Title = "Apple MacBook Pro 14 Inch Space Grey", Description = "The MacBook Pro 14 Inch in Space Grey is a powerful and sleek laptop, featuring Apple's M1 Pro chip for exceptional performance and a stunning Retina display.", Category = "laptops", Price = 1999.99m, Stock = 24, Thumbnail = "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp" },
            new Product { Id = 5, Title = "Asus Zenbook Pro Dual Screen Laptop", Description = "The Asus Zenbook Pro Dual Screen Laptop is a high-performance device with dual screens, providing productivity and versatility for creative professionals.", Category = "laptops", Price = 1799.99m, Stock = 45, Thumbnail = "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/thumbnail.webp" },
            new Product { Id = 6, Title = "Huawei Matebook X Pro", Description = "The Huawei Matebook X Pro is a slim and stylish laptop with a high-resolution touchscreen display, offering a premium experience for users on the go.", Category = "laptops", Price = 1399.99m, Stock = 75, Thumbnail = "https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/thumbnail.webp" },
            new Product { Id = 7, Title = "Apple", Description = "Fresh and crisp apples, perfect for snacking or incorporating into various recipes.", Category = "groceries", Price = 1.99m, Stock = 8, Thumbnail = "https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp" },
            new Product { Id = 8, Title = "Beef Steak", Description = "High-quality beef steak, great for grilling or cooking to your preferred level of doneness.", Category = "groceries", Price = 12.99m, Stock = 86, Thumbnail = "https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp" },
            new Product { Id = 9, Title = "Cat Food", Description = "Nutritious cat food formulated to meet the dietary needs of your feline friend.", Category = "groceries", Price = 8.99m, Stock = 46, Thumbnail = "https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp" }
        );
    }
}
