namespace IntermediateExercises;

// Exercise 3: Technical Support System - Queue<Ticket> and Stack<Ticket>
class Ticket
{
    public int TicketId { get; set; }
    public string Description { get; set; } = "";
    public string Status { get; set; } = "Pending";

    public Ticket(int ticketId, string description)
    {
        TicketId = ticketId;
        Description = description;
    }

    public override string ToString()
    {
        return $"{TicketId} | {Description} | {Status}";
    }
}

class SupportSystem
{
    static void DisplayPending(Queue<Ticket> pending)
    {
        Console.WriteLine("Pending tickets:");
        if (pending.Count == 0)
        {
            Console.WriteLine("  None");
            return;
        }
        foreach (Ticket ticket in pending)
        {
            Console.WriteLine("  " + ticket);
        }
    }

    static void ProcessNext(Queue<Ticket> pending, Stack<Ticket> resolved)
    {
        if (pending.Count == 0)
        {
            Console.WriteLine("No pending tickets to process");
            return;
        }
        Ticket ticket = pending.Dequeue();   // FIFO
        ticket.Status = "Resolved";
        resolved.Push(ticket);
        Console.WriteLine($"Resolved: {ticket}");
    }

    static void ReopenLast(Queue<Ticket> pending, Stack<Ticket> resolved)
    {
        if (resolved.Count == 0)
        {
            Console.WriteLine("No resolved tickets to reopen");
            return;
        }
        Ticket ticket = resolved.Pop();
        ticket.Status = "Pending";
        pending.Enqueue(ticket);
        Console.WriteLine($"Reopened: {ticket}");
    }

    public static void Run()
    {
        Queue<Ticket> pending = new Queue<Ticket>();
        pending.Enqueue(new Ticket(101, "Password reset"));
        pending.Enqueue(new Ticket(102, "Network issue"));
        pending.Enqueue(new Ticket(103, "Software installation"));
        pending.Enqueue(new Ticket(104, "Printer issue"));
        pending.Enqueue(new Ticket(105, "Email configuration"));

        Stack<Ticket> resolved = new Stack<Ticket>();

        // 1. Add new tickets to the queue
        pending.Enqueue(new Ticket(106, "Laptop is slow"));
        Console.WriteLine("Added ticket 106 to the queue");

        // 2, 3, 4. Process in FIFO order, mark Resolved, move to the stack
        ProcessNext(pending, resolved);
        ProcessNext(pending, resolved);

        // 5. Display all pending tickets
        DisplayPending(pending);

        // 6. Most recently resolved ticket, without removing it
        if (resolved.Count > 0)
        {
            Console.WriteLine("Most recently resolved: " + resolved.Peek());
        }

        // 7. Reopen the most recently resolved ticket
        ReopenLast(pending, resolved);

        // 8. Pending and resolved counts
        Console.WriteLine($"Pending: {pending.Count}, Resolved: {resolved.Count}");
        DisplayPending(pending);
    }
}
