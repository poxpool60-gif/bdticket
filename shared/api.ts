// User Roles and Authentication
export type UserRole = "admin" | "manager" | "staff";

export interface User {
  id: string;
  username: string;
  role: UserRole;
  name: string;
  email?: string;
  phone?: string;
  // Support both server and client timestamp styles
  createdAt?: string;
  created_at?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

// Ticket and Inventory Management
export type TicketStatus = "available" | "booked" | "locked" | "sold";
export type PaymentType = "full" | "partial";

export interface Country {
  code: string;
  name: string;
  flag: string;
  totalTickets: number;
  availableTickets: number;
}

// Broaden to include server snake_case fields used by UI
export interface TicketBatch {
  id: string;
  // camelCase
  country?: string;
  airline?: string;
  flightDate?: string;
  flightTime?: string;
  buyingPrice?: number;
  quantity?: number;
  agentName?: string;
  agentContact?: string;
  agentAddress?: string;
  remarks?: string;
  documentUrl?: string;
  createdAt?: string;
  createdBy?: string;
  // snake_case
  country_code?: string;
  airline_name?: string;
  flight_date?: string;
  flight_time?: string;
  buying_price?: number;
  agent_name?: string;
  agent_contact?: string;
  agent_address?: string;
  document_url?: string;
  created_at?: string;
  created_by?: string;
}

export interface Ticket {
  id: string;
  // camelCase
  batchId?: string;
  status: TicketStatus;
  sellingPrice?: number;
  passengerInfo?: PassengerInfo;
  soldBy?: string;
  soldAt?: string;
  lockedUntil?: string;
  bookingId?: string;
  // snake_case used throughout UI
  batch_id?: string;
  selling_price: number;
  flight_number?: string;
  aircraft?: string;
  terminal?: string;
  arrival_time?: string;
  duration?: string;
  available_seats: number;
  total_seats: number;
  locked_until?: string;
  sold_by?: string;
  sold_at?: string;
  created_at?: string;
  updated_at?: string;
  batch?: TicketBatch;
  country?: {
    code: string;
    name: string;
    flag: string;
  };
}

export interface PassengerInfo {
  name: string;
  passportNo: string;
  phone: string;
  paxCount: 1;
  email?: string;
}

export interface Booking {
  id: string;
  ticketId: string;
  agentInfo: {
    name: string;
    phone?: string;
    email?: string;
  };
  passengerInfo: PassengerInfo;
  sellingPrice: number;
  paymentType: PaymentType;
  comments?: string;
  createdAt: string;
  createdBy: string;
  confirmedAt?: string;
  expiresAt: string;
  // Additional fields used in UI
  status?: "pending" | "confirmed" | "cancelled" | "expired";
  ticketInfo?: { flightDate?: string };
}

// Dashboard and Analytics
export interface DashboardStats {
  todaysSales: {
    count: number;
    amount: number;
  };
  totalBookings: number;
  lockedTickets: number;
  totalInventory: number;
  estimatedProfit?: number;
}

export interface TicketBuyingSummary {
  todaysTicketsBought: number;
  estimatedProfit: number;
  totalInventory: number;
  unsoldTickets: number;
}

// API Responses
export interface PingResponse {
  message: string;
  timestamp: string;
}

export interface CountriesResponse {
  countries: Country[];
  totals?: { total: number; available: number };
}

export interface TicketsResponse {
  tickets: any[];
  total: number;
}

export interface BookingResponse {
  booking: Booking;
  bookingId?: string;
  success: boolean;
  message: string;
}

export interface TicketBatchResponse {
  batch: TicketBatch;
  ticketsCreated: number;
  success: boolean;
}

// Request types for creating new resources
export interface CreateTicketBatchRequest {
  country: string;
  airline: string;
  flightDate: string;
  flightTime: string;
  buyingPrice: number;
  quantity: number;
  agentName: string;
  agentContact?: string;
  agentAddress?: string;
  remarks?: string;
}

export interface CreateBookingRequest {
  ticketId: string;
  agentInfo: {
    name: string;
    phone?: string;
    email?: string;
  };
  passengerInfo: PassengerInfo;
  sellingPrice: number;
  paymentType: PaymentType;
  comments?: string;
}

// Filter and search options
export interface TicketFilters {
  country?: string;
  airline?: string;
  status?: TicketStatus;
  dateFrom?: string;
  dateTo?: string;
}

export interface ProfitReport {
  ticketId: string;
  airline: string;
  flightDate: string;
  buyingPrice: number;
  sellingPrice: number;
  profit: number;
  soldBy: string;
  soldAt: string;
}

// Simple demo response type for legacy Index page
export interface DemoResponse { message: string };
