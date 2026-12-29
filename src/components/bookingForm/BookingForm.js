"use client";

import React, { useState } from "react";
import Link from "next/link";
import Spinner from "@/components/spinner/Spinner";
import { toast } from "react-toastify";
import { submitWeb3Form } from "@/lib/submitWeb3Form";

const fieldClass =
  "flex w-full flex-[1_0_0%] gap-2.5 rounded border border-transparent bg-field p-4 text-base/[normal] outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:font-light placeholder:text-muted focus:border-ink-soft focus:bg-white focus:shadow-[0_0_0_3px_rgba(33,29,29,0.08)]";
const inputClass = `${fieldClass} font-normal`;
const selectClass = `${fieldClass} font-light text-muted`;
const textareaClass = `${fieldClass} resize-none font-normal`;

const BookingForm = ({
  selectedHall,
  selectedPackage,
  packageFee,
  selectedAddons,
}) => {
  const defaultValues = {
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    eventName: "",
    date: "",
    eventTime: "", // New field for time period
    estimatedGroupSize: "",
    Alcohol: "",
    scheduleTour: "",
    phoneBooth: "",
    message: "",
    agreement: false,
    news: false,
  };
  const [formData, setFormData] = useState(defaultValues);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    const val = type === "checkbox" ? checked : value;
    setFormData({
      ...formData,
      [name]: val,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    const phoneDigits = formData.phoneNumber.replace(/\D/g, "");
    if (!phoneDigits) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (phoneDigits.length < 10) {
      newErrors.phoneNumber = "Enter at least 10 digits";
    }
    if (!formData.agreement) {
      newErrors.agreement = "You must agree to the terms and conditions";
    }

    return newErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    const dataToSend = {
      ...formData,
      phoneNumber: formData.phoneNumber.replace(/\D/g, ""),
      selectedHall,
      selectedPackage,
      packageFee,
      selectedAddons,
    };

    try {
      const hall = selectedHall || "Not specified";
      const pkg = selectedPackage || "Not specified";
      const addons =
        Array.isArray(selectedAddons) && selectedAddons.length > 0
          ? selectedAddons.join(", ")
          : "None";

      await submitWeb3Form({
        subject: `[BOOKING] ${pkg} package — ${hall}`,
        from_name: "Kulture — Book Now Form",
        "FORM TYPE": "BOOKING — Package request",
        "Form Page": "Complete Your Booking (/bookings)",
        replyto: dataToSend.email,
        name: `${dataToSend.firstName} ${dataToSend.lastName}`,
        email: dataToSend.email,
        "First Name": dataToSend.firstName,
        "Last Name": dataToSend.lastName,
        "Phone Number": dataToSend.phoneNumber,
        Venue: hall,
        Package: pkg,
        "Package Fee (USD)":
          dataToSend.packageFee != null ? String(dataToSend.packageFee) : "N/A",
        "Selected Add-Ons": addons,
        "Event Name": dataToSend.eventName || "(none)",
        "Desired Date": dataToSend.date || "(none)",
        "Time Period": dataToSend.eventTime || "(none)",
        "Estimated Group Size": dataToSend.estimatedGroupSize || "(none)",
        "Serving Alcohol": dataToSend.Alcohol || "(none)",
        "Schedule A Tour": dataToSend.scheduleTour || "(none)",
        "360 Phone Booth": dataToSend.phoneBooth || "(none)",
        message: dataToSend.message || "(none)",
        "Marketing Opt-In": dataToSend.news ? "Yes" : "No",
        "Agreed to Terms": dataToSend.agreement ? "Yes" : "No",
      });

      toast.success("Your request has been successfully sent!");

      setFormData(defaultValues);
    } catch (error) {
      console.error("There was an error!", error);
      toast.error(
        error.message ||
          "There was an error sending your request. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-[1_0_0%] flex-col gap-8 bg-white p-8 max-md:p-4">
      <form className="flex flex-col justify-center gap-6" onSubmit={handleSubmit}>
        <h3 className="mb-1 text-2xl/normal font-normal text-ink-soft">
          Contact information
        </h3>

        <div className="flex items-center gap-6 self-stretch max-md:flex-col">
          <div className="flex w-full flex-col gap-2.5">
            <input
              type="text"
              id="firstName"
              name="firstName"
              className={inputClass}
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleInputChange}
            />
            {errors.firstName && (
              <p className="text-sm/normal font-normal text-[red]">{errors.firstName}</p>
            )}
          </div>

          <div className="flex w-full flex-col gap-2.5">
            <input
              type="text"
              id="lastName"
              name="lastName"
              className={inputClass}
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleInputChange}
            />
            {errors.lastName && (
              <p className="text-sm/normal font-normal text-[red]">{errors.lastName}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-6 self-stretch max-md:flex-col">
          <div className="flex w-full flex-col gap-2.5">
            <input
              type="email"
              id="email"
              name="email"
              className={inputClass}
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
            />
            {errors.email && <p className="text-sm/normal font-normal text-[red]">{errors.email}</p>}
          </div>

          <div className="flex w-full flex-col gap-2.5">
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              className={inputClass}
              placeholder="Phone Number"
              value={formData.phoneNumber}
              onChange={handleInputChange}
            />
            {errors.phoneNumber && (
              <p className="text-sm/normal font-normal text-[red]">{errors.phoneNumber}</p>
            )}
          </div>
        </div>

        <input
          type="text"
          id="eventName"
          name="eventName"
          className={inputClass}
          placeholder="Event Name"
          value={formData.eventName}
          onChange={handleInputChange}
          required
        />

        <div className="flex items-center gap-6 self-stretch max-md:flex-col">
          <div className="flex w-full flex-col gap-2">
            <label htmlFor="date" className="text-sm/[1.4] font-semibold text-ink-soft">
              Desired Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              className={inputClass}
              placeholder="Desired Date"
              value={formData.date}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="flex w-full flex-col gap-2">
            <label htmlFor="eventTime" className="text-sm/[1.4] font-semibold text-ink-soft">
              Time Period
            </label>
            <select
              id="eventTime"
              name="eventTime"
              className={selectClass}
              value={formData.eventTime}
              onChange={handleInputChange}
              required
            >
              <option value="">Select Time Period *</option>
              <option value="AM (11:00 AM - 5:00 PM)">
                AM (11:00 AM - 5:00 PM)
              </option>
              <option value="PM (6:00 PM - 12:00 AM)">
                PM (6:00 PM - 12:00 AM)
              </option>
            </select>
          </div>
        </div>

        <input
          type="number"
          id="estimatedGroupSize"
          name="estimatedGroupSize"
          className={inputClass}
          placeholder="Estimated Group Size"
          value={formData.estimatedGroupSize}
          onChange={handleInputChange}
          required
        />

        <select
          id="Alcohol"
          name="Alcohol"
          className={selectClass}
          value={formData.Alcohol}
          onChange={handleInputChange}
          required
        >
          <option value="">Will You Be Serving Alcohol? *</option>
          <option value="YES">YES</option>
          <option value="NO">NO</option>
        </select>

        <select
          id="scheduleTour"
          name="scheduleTour"
          className={selectClass}
          value={formData.scheduleTour}
          onChange={handleInputChange}
          required
        >
          <option value="">Do You Need To Schedule A Tour? *</option>
          <option value="YES">YES</option>
          <option value="NO">NO</option>
        </select>

        <select
          id="phoneBooth"
          name="phoneBooth"
          className={selectClass}
          value={formData.phoneBooth}
          onChange={handleInputChange}
          required
        >
          <option value="">Would You Like To Rent A 360 Phone Booth? *</option>
          <option value="YES">YES</option>
          <option value="NO">NO</option>
        </select>

        <textarea
          name="message"
          id="message"
          className={textareaClass}
          placeholder="Type Your Message"
          value={formData.message}
          onChange={handleInputChange}
          rows={5}
        ></textarea>

        <div className="flex items-center gap-4 self-stretch">
          <div className="flex w-full flex-col gap-2.5">
            <div className="flex items-center justify-center gap-4 self-start">
              <input
                type="checkbox"
                id="agreement"
                name="agreement"
                checked={formData.agreement}
                onChange={handleInputChange}
              />
              <p className="text-base font-semibold text-subtle">
                I agree to the{" "}
                <Link href="/" className="text-[#64a8cf] underline">
                  terms and conditions
                </Link>
              </p>
            </div>

            {errors.agreement && (
              <p className="text-sm/normal font-normal text-[red]">{errors.agreement}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 self-stretch">
          <input
            type="checkbox"
            id="news"
            name="news"
            checked={formData.news}
            onChange={handleInputChange}
          />
          <p className="text-base font-semibold text-subtle">
            Be the first to know about our exclusive discounts.
          </p>
        </div>

        <button
          type="submit"
          className="flex min-w-[200px] cursor-pointer items-center justify-center gap-2.5 self-end rounded border border-ink bg-ink px-8 py-4 text-base font-normal text-white transition-colors duration-200 enabled:hover:bg-transparent enabled:hover:text-ink disabled:cursor-not-allowed disabled:bg-[#ccc] disabled:text-[#666]"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <Spinner />
              <span>Sending...</span>
            </div>
          ) : (
            "Send a request"
          )}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
