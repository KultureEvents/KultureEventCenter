"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Arrow2 } from "../../../public/svg";
import Spinner from "@/components/spinner/Spinner";
import { toast } from "react-toastify";
import { submitWeb3Form } from "@/lib/submitWeb3Form";

const inputBase =
  "w-full rounded border px-5 py-4 text-base font-light text-ink-soft outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-muted focus:border-ink-soft focus:bg-white focus:shadow-[0_0_0_3px_rgba(33,29,29,0.08)]";
const fieldWrapper = "flex w-full flex-col gap-2";
const labelClass = "text-sm/[1.4] font-semibold text-ink-soft";
const errorClass = "text-[0.8125rem]/[1.4] font-normal text-danger";

const fieldClass = (hasError) =>
  `${inputBase} appearance-none ${
    hasError ? "border-danger bg-[#fff8f7]" : "border-transparent bg-field"
  }`;

const normalizePhone = (value) => value.replace(/\D/g, "");

const Message = ({ imgSrc }) => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const today = new Date().toISOString().split("T")[0];

  const validate = (data) => {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = normalizePhone(data.phoneNumber || "");

    if (!data.fullName?.trim()) {
      nextErrors.fullName = "Full name is required";
    }

    if (!data.email?.trim()) {
      nextErrors.email = "Email address is required";
    } else if (!emailRegex.test(data.email)) {
      nextErrors.email = "Enter a valid email address";
    }

    if (!phoneDigits) {
      nextErrors.phoneNumber = "Phone number is required";
    } else if (phoneDigits.length < 10) {
      nextErrors.phoneNumber = "Enter at least 10 digits";
    }

    if (!data.date) {
      nextErrors.date = "Date of event is required";
    }

    if (!data.venue) {
      nextErrors.venue = "Please select a venue";
    }

    if (!data.hearAboutUs?.trim()) {
      nextErrors.hearAboutUs = "This field is required";
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    data.phoneNumber = normalizePhone(data.phoneNumber);

    const formErrors = validate(data);
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    setLoading(true);

    try {
      await submitWeb3Form({
        subject: `[CONTACT] General inquiry — ${data.venue}`,
        from_name: "Kulture — Contact Form",
        "FORM TYPE": "CONTACT — General inquiry",
        "Form Page": "Message Us (Home / About / Contact)",
        replyto: data.email,
        name: data.fullName,
        email: data.email,
        "Full Name": data.fullName,
        "Phone Number": data.phoneNumber,
        "Date of Event": data.date,
        Venue: data.venue,
        "How Did You Hear About Us": data.hearAboutUs,
        message: data.message || "(none)",
      });

      toast.success("Message sent successfully. We will get back to you shortly.");
      e.target.reset();
      setErrors({});
    } catch (error) {
      console.error("There was a problem with your submission:", error);
      toast.error(
        error.message ||
          "We could not send your message right now. Please try again or call us directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex items-center justify-center bg-[url('/images/bg.png')] bg-cover bg-center bg-no-repeat py-16 max-sm:py-10">
      <div className="mx-auto grid w-full max-w-[1300px] grid-cols-[minmax(280px,1fr)_minmax(320px,1.2fr)] items-stretch gap-8 max-[993px]:grid-cols-1">
        <div className="flex min-h-full flex-col items-center gap-8 rounded bg-paper px-10 py-12 text-center shadow-[0_12px_40px_rgba(33,29,29,0.06)] max-[993px]:min-h-auto max-[993px]:px-6 max-[993px]:py-10">
          <p className="text-sm/normal font-normal tracking-[0.12em] text-ink-soft uppercase">
            INQUIRIES &amp; GENERAL MESSAGES
          </p>

          <h2 className="text-[clamp(1.75rem,3vw,2.25rem)]/tight font-normal text-ink-soft">
            Message Us Here and We Will Get Back to You Shortly
          </h2>

          <Arrow2 className="w-12 max-[993px]:rotate-90" />
          <div className="mt-auto w-full max-[993px]:order-first max-[993px]:mt-0">
            <Image
              src={imgSrc}
              alt="Event venue interior"
              width={600}
              height={400}
              className="h-auto w-full rounded-xs"
            />
          </div>
        </div>

        <div className="flex min-h-full flex-col rounded bg-paper px-8 py-10 shadow-[0_12px_40px_rgba(33,29,29,0.06)] max-sm:px-5 max-sm:py-8">
          <form
            onSubmit={handleSubmit}
            className="flex h-full w-full flex-col gap-6"
            noValidate
          >
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 max-sm:grid-cols-1">
              <div className={fieldWrapper}>
                <label htmlFor="fullName" className={labelClass}>
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  className={fieldClass(errors.fullName)}
                  placeholder="Enter your full name"
                  autoComplete="name"
                />
                {errors.fullName && (
                  <span className={errorClass}>{errors.fullName}</span>
                )}
              </div>

              <div className={fieldWrapper}>
                <label htmlFor="email" className={labelClass}>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={fieldClass(errors.email)}
                  placeholder="Enter your email address"
                  autoComplete="email"
                />
                {errors.email && (
                  <span className={errorClass}>{errors.email}</span>
                )}
              </div>

              <div className={fieldWrapper}>
                <label htmlFor="phoneNumber" className={labelClass}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  className={fieldClass(errors.phoneNumber)}
                  placeholder="e.g. (404) 555-1234"
                  autoComplete="tel"
                />
                {errors.phoneNumber && (
                  <span className={errorClass}>{errors.phoneNumber}</span>
                )}
              </div>

              <div className={fieldWrapper}>
                <label htmlFor="date" className={labelClass}>
                  Date of Event
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  min={today}
                  className={`${fieldClass(errors.date)} cursor-pointer`}
                />
                {errors.date && (
                  <span className={errorClass}>{errors.date}</span>
                )}
              </div>

              <div className={fieldWrapper}>
                <label htmlFor="venue" className={labelClass}>
                  Venue
                </label>
                <select
                  id="venue"
                  name="venue"
                  className={`${fieldClass(errors.venue)} cursor-pointer`}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a venue
                  </option>
                  <option value="Kulture I">Kulture I</option>
                  <option value="Kulture II">Kulture II</option>
                </select>
                {errors.venue && (
                  <span className={errorClass}>{errors.venue}</span>
                )}
              </div>

              <div className={fieldWrapper}>
                <label htmlFor="hearAboutUs" className={labelClass}>
                  How Did You Hear About Us?
                </label>
                <input
                  type="text"
                  id="hearAboutUs"
                  name="hearAboutUs"
                  className={fieldClass(errors.hearAboutUs)}
                  placeholder="Social media, friend, search, etc."
                />
                {errors.hearAboutUs && (
                  <span className={errorClass}>{errors.hearAboutUs}</span>
                )}
              </div>
            </div>

            <div className={fieldWrapper}>
              <label htmlFor="message" className={labelClass}>
                Your Message
              </label>
              <textarea
                name="message"
                id="message"
                className={`${inputBase} min-h-[140px] resize-y border-transparent bg-field`}
                placeholder="Tell us about your event, guest count, or any questions"
                rows={5}
              />
            </div>

            <div className="mt-auto flex justify-end pt-2 max-sm:justify-stretch">
              <button
                type="submit"
                className="inline-flex min-w-40 cursor-pointer items-center justify-center gap-2 rounded border border-ink-soft bg-ink-soft px-8 py-4 text-base/[normal] font-normal tracking-[0.02em] text-paper transition duration-200 enabled:hover:bg-transparent enabled:hover:text-ink-soft enabled:active:translate-y-px disabled:cursor-not-allowed disabled:border-subtle disabled:bg-subtle max-sm:w-full"
                disabled={loading}
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <Spinner />
                    Submitting...
                  </span>
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Message;
