namespace CSharpExercises
{
    internal class Vehicle
    {
        public string RegistrationNumber { get; set; } = "";
        public string Brand { get; set; } = "";
        public string Model { get; set; } = "";
        public int Speed { get; set; }

        // increase speed
        public void Accelerate(int value)
        {
            Speed = Speed + value;
        }

        // decrease speed, but never go below zero
        public void Brake(int value)
        {
            Speed = Speed - value;

            if (Speed < 0)
            {
                Speed = 0;
            }
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"{Brand} {Model} ({RegistrationNumber}) - Speed: {Speed} km/h");
        }
    }
}
