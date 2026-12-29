"use client";
import React from "react";
import { useCalendlyEventListener, InlineWidget } from "react-calendly";

const ScheduleMeeting = () => {
  useCalendlyEventListener({
    onProfilePageViewed: () => console.log("onProfilePageViewed"),
    onDateAndTimeSelected: () => console.log("onDateAndTimeSelected"),
    onEventTypeViewed: () => console.log("onEventTypeViewed"),
    onEventScheduled: (e) => console.log(e.data.payload),
  });
  return (
    <section className="section-y">
      <InlineWidget url="https://calendly.com/info-thcx/kultureevents" />
    </section>
  );
};

export default ScheduleMeeting;
