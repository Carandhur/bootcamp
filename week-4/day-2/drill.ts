interface TicketInput {
  ticketId: number;
  trade: string;
  priority: number;
  dueYear: number;
}

const ALLOWED_TRADES = ["Electrician", "Plumber", "Roofer", "Glazier", "Mason"];

const tickets: TicketInput[] = [
  { ticketId: 101, trade: "Plumber", priority: 3, dueYear: 2027 }, //Valid
  { ticketId: 102, trade: "Painter", priority: 2, dueYear: 2026 }, //Bad trade
  { ticketId: 103, trade: "Roofer", priority: 5, dueYear: 2028 }, //Valid
  { ticketId: -4, trade: "Mason", priority: 1, dueYear: 2025 }, //bad Id
  { ticketId: 105, trade: "Glazier", priority: 2, dueYear: 2019 }, // bad year
  { ticketId: 106, trade: "Electrician", priority: 8, dueYear: 2026 }, //Bad priority
];

class TicketError extends Error {
  field: string;

  constructor(field: string, message: string) {
    super(message);
    this.name = "TicketError";
    this.field = field;
  }
}

function validateTicket(ticket: TicketInput): TicketInput {
  if (!(ticket.ticketId >= 1 && Number.isInteger(ticket.ticketId))) {
    throw new TicketError(
      "ticketId",
      `must be integer ≥ 1, got ${ticket.ticketId}`,
    );
  }
  if (!ALLOWED_TRADES.includes(ticket.trade)) {
    throw new TicketError(
      `trade`,
      `must be in the allowed, got ${ticket.trade}`,
    );
  }

  if (
    !(
      Number.isInteger(ticket.priority) &&
      ticket.priority >= 1 &&
      ticket.priority <= 5
    )
  ) {
    throw new TicketError(
      "priority",
      `must be integer between 1 and 5, got ${ticket.priority}`,
    );
  }
  if (!(ticket.dueYear >= 2020 && ticket.dueYear <= 2030)) {
    throw new TicketError(
      "dueYear",
      `must be between 2020 and 2030, got ${ticket.dueYear}`,
    );
  }
  return ticket;
}
try {
  console.log(validateTicket(tickets[4]!));
} catch (err) {
  if (err instanceof TicketError) {
    console.log(err.field, err.message);
  } else {
    throw err;
  }
}

interface TicketRejection {
  ticketId: number;
  field: string;
  message: string;
}

interface TicketBatch {
  valid: TicketInput[];
  rejected: TicketRejection[];
}

function validateTickets(records: TicketInput[]): TicketBatch {
  const valid: TicketInput[] = [];
  const rejected: TicketRejection[] = [];
  for (const record of records) {
    try {
      validateTicket(record);
      valid.push(record);
    } catch (err) {
      if (err instanceof TicketError) {
        rejected.push({
          ticketId: record.ticketId,
          field: err.field,
          message: err.message,
        });
      } else {
        throw err;
      }
    }
  }
  return { valid, rejected };
}

console.log(validateTickets(tickets));
