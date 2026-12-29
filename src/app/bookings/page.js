"use client";

import React, { Suspense } from "react";
import Spinner from "@/components/spinner/Spinner";
import BookingContent from "@/appSections/bookingSection/BookingContent";

const BookingsPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex h-[60vh] items-center justify-center">
          <Spinner />
          <span>Loading...</span>
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
};

export default BookingsPage;
