import { createServerFn } from "@tanstack/react-start";

import { createBookingSchema, createRestaurantSchema } from "@/lib/booking-validation";

export const saveBookingEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => createBookingSchema().parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("booking_enquiries").insert({
      guest_name: data.guestName,
      phone_number: data.phoneNumber,
      check_in: data.checkIn,
      check_out: data.checkOut,
      adults: data.adults,
      children: data.children,
      room_preference: data.roomPreference,
      message: data.message,
    });

    if (error) {
      throw new Error("We couldn't save your enquiry. Please try again or call the hotel.");
    }

    return { saved: true };
  });

export const saveRestaurantEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => createRestaurantSchema().parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("restaurant_enquiries").insert({
      guest_name: data.guestName,
      phone_number: data.phoneNumber,
      message: data.message,
    });

    if (error) {
      throw new Error("We couldn't save your dining enquiry. Please try again or call the hotel.");
    }

    return { saved: true };
  });
