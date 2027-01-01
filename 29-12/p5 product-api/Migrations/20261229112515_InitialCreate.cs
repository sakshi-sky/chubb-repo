using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ProductAPI.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Products",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Category = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Price = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    Stock = table.Column<int>(type: "int", nullable: false),
                    Thumbnail = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Products", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Category", "Description", "Price", "Stock", "Thumbnail", "Title" },
                values: new object[,]
                {
                    { 1, "smartphones", "The iPhone 5s is a classic smartphone known for its compact design and advanced features during its release. While it's an older model, it still provides a reliable user experience.", 199.99m, 25, "https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/thumbnail.webp", "iPhone 5s" },
                    { 2, "smartphones", "The iPhone 6 is a stylish and capable smartphone with a larger display and improved performance. It introduced new features and design elements, making it a popular choice in its time.", 299.99m, 60, "https://cdn.dummyjson.com/product-images/smartphones/iphone-6/thumbnail.webp", "iPhone 6" },
                    { 3, "smartphones", "The iPhone 13 Pro is a cutting-edge smartphone with a powerful camera system, high-performance chip, and stunning display. It offers advanced features for users who demand top-notch technology.", 1099.99m, 56, "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp", "iPhone 13 Pro" },
                    { 4, "laptops", "The MacBook Pro 14 Inch in Space Grey is a powerful and sleek laptop, featuring Apple's M1 Pro chip for exceptional performance and a stunning Retina display.", 1999.99m, 24, "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp", "Apple MacBook Pro 14 Inch Space Grey" },
                    { 5, "laptops", "The Asus Zenbook Pro Dual Screen Laptop is a high-performance device with dual screens, providing productivity and versatility for creative professionals.", 1799.99m, 45, "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/thumbnail.webp", "Asus Zenbook Pro Dual Screen Laptop" },
                    { 6, "laptops", "The Huawei Matebook X Pro is a slim and stylish laptop with a high-resolution touchscreen display, offering a premium experience for users on the go.", 1399.99m, 75, "https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/thumbnail.webp", "Huawei Matebook X Pro" },
                    { 7, "groceries", "Fresh and crisp apples, perfect for snacking or incorporating into various recipes.", 1.99m, 8, "https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp", "Apple" },
                    { 8, "groceries", "High-quality beef steak, great for grilling or cooking to your preferred level of doneness.", 12.99m, 86, "https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp", "Beef Steak" },
                    { 9, "groceries", "Nutritious cat food formulated to meet the dietary needs of your feline friend.", 8.99m, 46, "https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp", "Cat Food" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Products");
        }
    }
}
