namespace AdvancedExercises.Exercise6;

// Exercise 6: Ticket Classification using Pattern Matching
class SupportTicket
{
    public int TicketId { get; set; }
    public string Description { get; set; } = "";
    public int Priority { get; set; }
    public string Status { get; set; } = "";
}

class TicketClassification
{
    // 1. Switch expression
    static string Classify(int priority)
    {
        return priority switch
        {
            1 => "Critical",
            2 => "High",
            3 => "Medium",
            4 => "Low",
            _ => "Invalid"
        };
    }

    // 3. Null pattern
    static string Describe(SupportTicket? ticket)
    {
        return ticket switch
        {
            null => "Ticket not found",
            _ => $"Ticket {ticket.TicketId}: {ticket.Description} ({Classify(ticket.Priority)}, {ticket.Status})"
        };
    }

    public static void Run()
    {
        List<SupportTicket> tickets = new List<SupportTicket>()
        {
            new SupportTicket { TicketId = 1, Description = "Server is down", Priority = 1, Status = "Open" },
            new SupportTicket { TicketId = 2, Description = "Login page error", Priority = 2, Status = "InProgress" },
            new SupportTicket { TicketId = 3, Description = "Report takes long to load", Priority = 3, Status = "Open" },
            new SupportTicket { TicketId = 4, Description = "Change logo colour", Priority = 4, Status = "Closed" },
            new SupportTicket { TicketId = 5, Description = "Wrong priority entered", Priority = 9, Status = "Open" }
        };

        // 4. Classification of every ticket
        Console.WriteLine("Classification of every ticket:");
        foreach (SupportTicket ticket in tickets)
        {
            Console.WriteLine("  " + Describe(ticket));
        }

        // 2. Property pattern: priority 1 and status Open
        Console.WriteLine("Critical tickets that are open:");
        foreach (SupportTicket ticket in tickets)
        {
            if (ticket is { Priority: 1, Status: "Open" })
            {
                Console.WriteLine($"  Ticket {ticket.TicketId}: {ticket.Description}");
            }
        }

        // 3. A missing ticket
        SupportTicket? missing = tickets.Find(t => t.TicketId == 99);
        Console.WriteLine("Looking for ticket 99: " + Describe(missing));
    }
}
