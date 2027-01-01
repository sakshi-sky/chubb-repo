class Book
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Category { get; set; } = "";
    public int AvailableCopies { get; set; }

    public override string ToString() =>
        $"{Id,-4}{Title,-25}{Category,-14}{AvailableCopies}";
}
