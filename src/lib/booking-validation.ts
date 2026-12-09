import { z } from "zod";

export function getBookingToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function isValidPhoneNumber(value: string): boolean {
  if (!/^[+()\d\s-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}

export function createBookingSchema(today = getBookingToday()) {
  return z
    .object({
      guestName: z.string().trim().min(1, "Enter your name").max(100, "Name is too long"),
      phoneNumber: z
        .string()
        .trim()
        .min(1, "Enter a phone number")
        .max(20, "Phone number is too long")
        .refine(isValidPhoneNumber, "Enter a valid phone number"),
      checkIn: z.iso.date({ error: "Choose a valid check-in date" }),
      checkOut: z.iso.date({ error: "Choose a valid check-out date" }),
      adults: z.coerce.number().int().min(1, "At least one adult is required"),
      children: z.coerce.number().int().min(0, "Enter zero or more children"),
      roomPreference: z
        .string()
        .trim()
        .max(120, "Keep room preferences under 120 characters")
        .default(""),
      message: z.string().trim().max(1000, "Keep your message under 1,000 characters").default(""),
    })
    .superRefine((booking, context) => {
      if (booking.checkIn < today) {
        context.addIssue({
          code: "custom",
          path: ["checkIn"],
          message: "Check-in cannot be in the past",
        });
      }

      if (booking.checkOut <= booking.checkIn) {
        context.addIssue({
          code: "custom",
          path: ["checkOut"],
          message: "Check-out must be after check-in",
        });
      }
    });
}

export function createRestaurantSchema() {
  return z.object({
    guestName: z.string().trim().min(1, "Enter your name").max(100, "Name is too long"),
    phoneNumber: z
      .string()
      .trim()
      .min(1, "Enter a phone number")
      .max(20, "Phone number is too long")
      .refine(isValidPhoneNumber, "Enter a valid phone number"),
    message: z.string().trim().max(1000, "Keep your message under 1,000 characters").default(""),
  });
}

export type BookingEnquiryInput = z.infer<ReturnType<typeof createBookingSchema>>;
export type RestaurantEnquiryInput = z.infer<ReturnType<typeof createRestaurantSchema>>;
