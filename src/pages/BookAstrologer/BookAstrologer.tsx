/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link, useParams } from "react-router-dom";
import { useBookConsultationMutation } from "../../redux/Features/Consultation/consultationApi";
import { useEffect, useState } from "react";
import Button from "../../components/Reusable/Button/Button";
import {
  IoArrowBackOutline,
  IoCallOutline,
  IoChatbubblesOutline,
  IoCalendarOutline,
  IoTimeOutline,
  IoCheckmarkCircleOutline,
} from "react-icons/io5";
import { intents } from "../../constants/constants";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useGetAllSlotsByAstrologerIdQuery } from "../../redux/Features/Astrologer/slotApi";
import type { TSlots } from "../../types/slot.type";
import toast from "react-hot-toast";

// Helper: Format date to YYYY-MM-DD for API
const formatDateToAPI = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// Helper: Format date for display
const formatDateDisplay = (date: Date): string => {
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

const BookAstrologer = () => {
  const { id: astrologerId } = useParams();
  const [bookConsultation, { isLoading }] = useBookConsultationMutation();
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState<"chat" | "call" | null>(null);
  const [consultationFor, setConsultationFor] = useState("");
  const [requestMessage, setRequestMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [bookedSlotId, setBookedSlotId] = useState<string | null>(null);

  // Format date for API call
  const formattedDate = formatDateToAPI(selectedDate);

  // Only fetch slots if method is "call"
  const { data, isLoading: isSlotsLoading } = useGetAllSlotsByAstrologerIdQuery(
    {
      id: astrologerId,
      date: formattedDate,
    },
    {
      skip: method !== "call", // Skip API call if method is not "call"
    },
  );
  const slots = data?.data?.slots || [];

  const handleDateChange = (
    value: Date | Date[] | [Date | null, Date | null] | null,
  ) => {
    if (Array.isArray(value) || !(value instanceof Date)) {
      return;
    }

    setSelectedDate(value);
    setSelectedSlotId(null);
    setBookedSlotId(null);
  };

  useEffect(() => {
    setSelectedSlotId(null);
    setBookedSlotId(null);
  }, [selectedDate]);

  const handleBookAppointment = async () => {
    try {
      const payload: any = {
        astrologer: astrologerId,
        method,
        consultationFor,
        requestMessage,
      };

      if (method === "call" && selectedSlotId) {
        payload.bookedSlotId = selectedSlotId;
        payload.slotId = bookedSlotId;
      }

      const response = await bookConsultation(payload).unwrap();
      if (response?.success) {
        setIsSuccess(true);
      }
    } catch (error: any) {
      toast.error(error?.data?.message);
    }
  };

  const handleReset = () => {
    setStep(1);
    setMethod(null);
    setConsultationFor("");
    setRequestMessage("");
    setIsSuccess(false);
    setSelectedDate(new Date());
    setSelectedSlotId(null);
    setBookedSlotId(null);
  };

  const handleNextStep = () => {
    if (method === "call") {
      setStep(3);
    } else {
      handleBookAppointment();
    }
  };

  const renderStep = () => {
    // Success Screen
    if (isSuccess) {
      return (
        <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-10 text-center">
          <div className="w-24 h-24 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <IoCheckmarkCircleOutline className="w-12 h-12 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-neutral-5 mb-3">
            Booking Confirmed! 🎉
          </h3>
          <p className="text-neutral-10 text-sm leading-relaxed mb-8">
            Your consultation request has been sent successfully. Please wait
            for the astrologer to accept your request.
          </p>
          <Link to="/dashboard/user/session-history">
            <Button
              label="View Session History"
              variant="primary"
              className="w-full"
              onClick={handleReset}
            />
          </Link>
        </div>
      );
    }

    // Step 1: Choose Consultation Type
    if (step === 1) {
      return (
        <div className="w-full max-w-lg mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-neutral-5 mb-2">
              Choose Consultation Type
            </h2>
            <p className="text-neutral-10 text-sm">
              Select how you'd like to connect with the astrologer
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setMethod("call")}
              className={`p-8 rounded-2xl border-2 transition-all duration-300 ${
                method === "call"
                  ? "border-primary-5 bg-primary-5/10 shadow-lg shadow-primary-5/10"
                  : "border-neutral-20 hover:border-primary-5/50 hover:bg-primary-5/5"
              }`}
            >
              <div
                className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center ${
                  method === "call" ? "bg-primary-5/20" : "bg-neutral-20/50"
                }`}
              >
                <IoCallOutline
                  className={`text-3xl ${
                    method === "call" ? "text-primary-5" : "text-neutral-35"
                  }`}
                />
              </div>
              <span
                className={`text-base font-semibold block ${
                  method === "call" ? "text-primary-5" : "text-neutral-5"
                }`}
              >
                Call
              </span>
              <p className="text-xs text-neutral-10 mt-1">Talk directly</p>
            </button>

            <button
              onClick={() => setMethod("chat")}
              className={`p-8 rounded-2xl border-2 transition-all duration-300 ${
                method === "chat"
                  ? "border-primary-5 bg-primary-5/10 shadow-lg shadow-primary-5/10"
                  : "border-neutral-20 hover:border-primary-5/50 hover:bg-primary-5/5"
              }`}
            >
              <div
                className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center ${
                  method === "chat" ? "bg-primary-5/20" : "bg-neutral-20/50"
                }`}
              >
                <IoChatbubblesOutline
                  className={`text-3xl ${
                    method === "chat" ? "text-primary-5" : "text-neutral-35"
                  }`}
                />
              </div>
              <span
                className={`text-base font-semibold block ${
                  method === "chat" ? "text-primary-5" : "text-neutral-5"
                }`}
              >
                Chat
              </span>
              <p className="text-xs text-neutral-10 mt-1">Text-based</p>
            </button>
          </div>

          <Button
            label="Next"
            variant="primary"
            className="w-full py-4 text-base"
            onClick={() => setStep(2)}
            isDisabled={!method}
          />
        </div>
      );
    }

    // Step 2: Select Intent
    if (step === 2) {
      return (
        <div className="w-full max-w-lg mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <button
            onClick={() => setStep(1)}
            className="flex items-center gap-2 text-neutral-10 hover:text-neutral-5 transition-colors mb-6"
          >
            <IoArrowBackOutline size={20} />
            <span className="text-sm font-medium">Back</span>
          </button>

          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-neutral-5 mb-2">
              What brings you here?
            </h2>
            <p className="text-neutral-10 text-sm">
              Select an intent and share any additional details
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {intents?.map((intent) => (
              <button
                key={intent.label}
                onClick={() => setConsultationFor(intent.label)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center ${
                  consultationFor === intent.label
                    ? "border-primary-5 bg-primary-5/10 shadow-md shadow-primary-5/10"
                    : "border-neutral-20 hover:border-primary-5/50 hover:bg-primary-5/5"
                }`}
              >
                <img
                  src={intent.icon}
                  alt={intent.label}
                  className="w-8 h-8 mb-2"
                />
                <span className="text-xs font-medium text-neutral-5 text-center">
                  {intent.label}
                </span>
              </button>
            ))}
          </div>

          <textarea
            placeholder="Optional: Share more details about your concern..."
            value={requestMessage}
            onChange={(e) => setRequestMessage(e.target.value)}
            rows={4}
            className="w-full p-4 rounded-xl border border-neutral-20 focus:outline-none focus:border-primary-5 focus:ring-2 focus:ring-primary-5/20 resize-none text-sm transition-all duration-200"
          />

          <Button
            label={method === "call" ? "Next" : "Book Appointment"}
            variant="primary"
            className="w-full mt-6 py-4 text-base"
            onClick={handleNextStep}
            isDisabled={!consultationFor}
          />
        </div>
      );
    }

    // Step 3: Select Date & Time Slot (Only for Call Method)
    if (step === 3 && method === "call") {
      return (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-10 max-h-[90vh] overflow-y-auto">
          <button
            onClick={() => setStep(2)}
            className="flex items-center gap-2 text-neutral-10 hover:text-neutral-5 transition-colors mb-6"
          >
            <IoArrowBackOutline size={20} />
            <span className="text-sm font-medium">Back</span>
          </button>

          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-neutral-5 mb-2">
              Select Date & Time
            </h2>
            <p className="text-neutral-10 text-sm">
              Choose a date and time slot for your consultation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Calendar */}
            <div>
              <p className="text-sm font-semibold text-neutral-5 mb-3 flex items-center gap-2">
                <IoCalendarOutline size={18} />
                Select Date
              </p>
              <Calendar
                onChange={handleDateChange}
                value={selectedDate}
                minDate={new Date()}
                className="w-full border-0 shadow-none bg-transparent!"
                tileClassName={({ date }) => {
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  if (date < today) return "opacity-50 pointer-events-none";
                  return "";
                }}
              />
            </div>

            {/* Time Slots */}
            <div>
              <p className="text-sm font-semibold text-neutral-5 mb-3 flex items-center gap-2">
                <IoTimeOutline size={18} />
                Available Slots
                <span className="text-xs font-normal text-neutral-10 ml-1">
                  ({formatDateDisplay(selectedDate)})
                </span>
              </p>
              {isSlotsLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-5"></div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 max-h-78 overflow-y-auto pr-2">
                  {slots.length === 0 ? (
                    <p className="text-sm text-neutral-10 col-span-2 text-center py-8">
                      No slots available for this date
                    </p>
                  ) : (
                    slots?.map((slot: TSlots, index: number) => (
                      <button
                        key={index}
                        onClick={() => {
                          setSelectedSlotId(slot?._id);
                          setBookedSlotId(data?.data?._id);
                        }}
                        disabled={slot.isBooked}
                        className={`p-3 rounded-xl border-2 text-xs font-medium transition-all duration-200 ${
                          selectedSlotId === slot?._id
                            ? "border-primary-5 bg-primary-5/10 text-primary-5 shadow-md shadow-primary-5/10"
                            : !slot.isBooked
                              ? "border-neutral-20 hover:border-primary-5/50 hover:bg-primary-5/5 text-neutral-5"
                              : "border-red-200 bg-red-50 text-red-400 cursor-not-allowed opacity-60"
                        }`}
                      >
                        <span className="block">
                          {slot.startTime} - {slot.endTime}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          <Button
            label={isLoading ? "Please wait..." : "Book Appointment"}
            variant="primary"
            className="w-full mt-8 py-4 text-base"
            onClick={handleBookAppointment}
            isLoading={isLoading}
            isDisabled={isLoading || !selectedSlotId}
          />
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-0 lg:p-4 xl:p-6">
      {renderStep()}
    </div>
  );
};

export default BookAstrologer;
