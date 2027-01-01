using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace WebApiEmployeeDec29.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Employees",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    Email = table.Column<string>(type: "TEXT", nullable: false),
                    Department = table.Column<string>(type: "TEXT", nullable: false),
                    Designation = table.Column<string>(type: "TEXT", nullable: false),
                    Salary = table.Column<decimal>(type: "TEXT", nullable: false),
                    City = table.Column<string>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Employees", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Employees",
                columns: new[] { "Id", "City", "Department", "Designation", "Email", "Name", "Salary" },
                values: new object[,]
                {
                    { 1, "Pune", "IT", "Software Engineer", "rahul.sharma@example.com", "Rahul Sharma", 62000m },
                    { 2, "Delhi", "HR", "HR Executive", "priya.singh@example.com", "Priya Singh", 45000m },
                    { 3, "Jaipur", "Finance", "Accountant", "amit.verma@example.com", "Amit Verma", 52000m },
                    { 4, "Mumbai", "IT", "Tester", "sneha.patil@example.com", "Sneha Patil", 48000m },
                    { 5, "Hyderabad", "Sales", "Sales Manager", "karthik.reddy@example.com", "Karthik Reddy", 70000m },
                    { 6, "Kochi", "Finance", "Finance Analyst", "anjali.nair@example.com", "Anjali Nair", 58000m },
                    { 7, "Bengaluru", "IT", "Team Lead", "vikram.joshi@example.com", "Vikram Joshi", 95000m },
                    { 8, "Chennai", "Sales", "Sales Executive", "meera.iyer@example.com", "Meera Iyer", 40000m }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Employees");
        }
    }
}
