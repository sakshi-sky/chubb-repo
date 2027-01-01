using System.Text.Json.Serialization.Metadata;
using Microsoft.EntityFrameworkCore;
using WebApiStudentCourseDec29.Models;
using WebApiStudentCourseDec29.Data;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

// Lazy loading proxies add a "lazyLoader" field and lose the [JsonIgnore] on Course.Students
// when one object is returned, so both are removed here.
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.TypeInfoResolver = new DefaultJsonTypeInfoResolver
        {
            Modifiers =
            {
                typeInfo =>
                {
                    for (int i = typeInfo.Properties.Count - 1; i >= 0; i--)
                    {
                        string name = typeInfo.Properties[i].Name;
                        bool hide = name == "lazyLoader"
                            || (name == "students" && typeof(Course).IsAssignableFrom(typeInfo.Type));
                        if (hide)
                        {
                            typeInfo.Properties.RemoveAt(i);
                        }
                    }
                }
            }
        };
    });
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// Register the DbContext with the connection string from appsettings.json.
// UseLazyLoadingProxies loads Student.Course / Course.Students only when they are used.
// LogTo prints every SQL query to the console, so each lazy load can be seen.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection"))
           .UseLazyLoadingProxies()
           .LogTo(Console.WriteLine, LogLevel.Information));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
