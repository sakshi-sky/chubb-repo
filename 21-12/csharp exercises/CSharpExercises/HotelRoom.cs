namespace CSharpExercises
{
    internal class HotelRoom
    {
        public int RoomNumber { get; set; }
        public string RoomType { get; set; } = "";
        public decimal PricePerNight { get; set; }
        public bool IsOccupied { get; set; }

        // occupy the room, only if it is free
        public void CheckIn()
        {
            if (!IsOccupied)
            {
                IsOccupied = true;
                Console.WriteLine($"Room {RoomNumber}: checked in.");
            }
            else
            {
                Console.WriteLine($"Room {RoomNumber} is already occupied.");
            }
        }

        public void CheckOut()
        {
            IsOccupied = false;
            Console.WriteLine($"Room {RoomNumber}: checked out.");
        }

        public decimal CalculateBill(int nights)
        {
            return PricePerNight * nights;
        }

        public void DisplayDetails()
        {
            string status = IsOccupied ? "Occupied" : "Available";
            Console.WriteLine($"Room {RoomNumber} ({RoomType}) - Rs. {PricePerNight:F2} per night - {status}");
        }
    }
}
