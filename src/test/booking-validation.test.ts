import { describe, expect, it } from "vitest";

import { createBookingSchema } from "@/lib/booking-validation";

const today = "2026-12-09";

const validBooking = {
  guestName: "Mountain Guest",
  phoneNumber: "09528130471",
  checkIn: "2027-01-02",
  checkOut: "2027-01-04",
  adults: 2,
  children: 0,
  roomPreference: "",
  message: "",
};

describe("booking enquiry validation", () => {
  it("requires a guest name", () => {
    const result = createBookingSchema(today).safeParse({ ...validBooking, guestName: "  " });

    expect(result.success).toBe(false);
  });

  it("accepts the hotel's supplied phone number", () => {
    const result = createBookingSchema(today).safeParse(validBooking);

    expect(result.success).toBe(true);
  });

  it("rejects a check-in date before today", () => {
    const result = createBookingSchema(today).safeParse({
      ...validBooking,
      checkIn: "2026-12-08",
    });

    expect(result.success).toBe(false);
  });

  it("requires check-out to be after check-in", () => {
    const result = createBookingSchema(today).safeParse({
      ...validBooking,
      checkOut: "2027-01-02",
    });

    expect(result.success).toBe(false);
  });
});
