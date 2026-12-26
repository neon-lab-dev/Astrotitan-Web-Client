import {
  IoCalendarOutline,
  IoCall,
  IoChatbubblesOutline,
  IoHourglassOutline,
  IoTimeOutline,
  IoRefreshOutline,
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoDocumentTextOutline,
  IoStarOutline,
} from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { formatDate, formatDateTime } from "../../../utils/formatDate";
import type { TConsultation } from "../../../types/consultation.type";
import { useDispatch } from "react-redux";
import { setSelectedConsultation } from "../../../redux/Features/Consultation/consultationChatSlice";
import { useState } from "react";
import RescheduleCall from "./RescheduleCall";
import RecommendationsModal from "./RecommendationsModal";

interface SessionHistoryCardProps {
  booking: TConsultation;
}

const SessionHistoryCard = ({ booking }: SessionHistoryCardProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showRecommendationsModal, setShowRecommendationsModal] =
    useState(false);

  const handleChatNow = () => {
    const participant = booking?.astrologer;
    if (!participant) {
      console.error("No participant found");
      return;
    }

    dispatch(
      setSelectedConsultation({
        consultationId: booking._id,
        participant: {
          _id: participant.accountId,
          name: participant?.displayName,
          firstName: participant?.firstName,
          lastName: participant?.lastName,
          profilePicture: participant?.profilePicture,
          accountId: participant?.accountId,
          role: "astrologer",
        },
      }),
    );

    navigate(`/dashboard/user/chat/${booking?._id}`);
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-green-50 text-green-600 border-green-100";
      case "pending":
        return "bg-amber-50 text-amber-600 border-amber-100";
      case "scheduled":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "ended":
        return "bg-slate-100 text-slate-500 border-slate-200";
      default:
        return "bg-neutral-20 text-neutral-10 border-neutral-30";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "accepted":
        return "Accepted";
      case "pending":
        return "Pending";
      case "scheduled":
        return "Scheduled";
      case "ended":
        return "Ended";
      default:
        return status || "Unknown";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "accepted":
        return <IoCheckmarkCircleOutline size={12} />;
      case "pending":
        return <IoHourglassOutline size={12} />;
      case "scheduled":
        return <IoCalendarOutline size={12} />;
      case "ended":
        return <IoCloseCircleOutline size={12} />;
      default:
        return null;
    }
  };

  // Check if reschedule is allowed (only for scheduled calls)
  const canReschedule =
    booking?.status === "scheduled" &&
    booking?.method === "call" &&
    !booking?.meeting?.rescheduleRequest?.requestedTime;

  return (
    <>
      <div
        className={`group relative bg-white border rounded-3xl p-4 md:p-5 transition-all duration-300 hover:shadow-xl hover:shadow-neutral-20/40 ${
          booking?.status === "pending"
            ? "border-amber-200/50"
            : booking?.status === "accepted"
              ? "border-green-200/50"
              : booking?.status === "scheduled"
                ? "border-blue-200/50"
                : "border-primary-5/30"
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          {/* Consultant Photo + Status Badge */}
          <div className="relative shrink-0">
            <img
              src={booking?.astrologer?.profilePicture}
              alt={booking?.astrologer?.displayName}
              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover shadow-sm ring-2 ring-transparent group-hover:ring-primary-5/10 transition-all"
            />
            <div
              className={`absolute -top-2 -left-2 px-2.5 py-0.5 rounded-lg border text-[9px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1 ${getStatusStyles(booking.status)}`}
            >
              {getStatusIcon(booking.status)}
              {getStatusLabel(booking.status)}
            </div>
          </div>

          {/* Booking Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-lg font-semibold text-neutral-5">
                  {booking?.astrologer?.displayName || "Astrologer"}
                </h4>
                <p className="text-sm text-neutral-10 font-Satoshi truncate max-w-62 md:max-w-md">
                  <span className="text-neutral-10">Purpose:</span>{" "}
                  {booking?.consultationFor}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-4">
              <div className="flex items-center gap-1.5 text-neutral-10 bg-neutral-20/30 border border-neutral-20 px-3 py-1.5 rounded-lg">
                <IoCalendarOutline className="text-neutral-5" size={14} />
                <span className="text-xs font-medium font-Satoshi">
                  Booked On: {formatDate(booking?.createdAt as string)}
                </span>
              </div>
              {/* Meeting Info (if scheduled) */}
              {booking?.status === "scheduled" &&
                booking?.meeting?.scheduledAt && (
                  <div className="flex items-center gap-2 bg-blue-50/50 px-3 py-1.5 rounded-lg border border-blue-100/50">
                    <IoTimeOutline className="text-blue-600" size={14} />
                    <span className="text-xs font-medium text-blue-700">
                      Meeting: {formatDateTime(booking.meeting.scheduledAt)}
                    </span>
                  </div>
                )}
            </div>

            {/* Request Message (if any) */}
            {booking?.requestMessage && (
              <p className="text-xs text-neutral-35 mt-2 italic">
                "{booking.requestMessage}"
              </p>
            )}
          </div>

          {/* Actions Side */}
          <div className="flex md:flex-col gap-2 md:border-l md:border-neutral-20 md:pl-5 min-w-37">
            {/* Accepted - Show Chat Now */}
            {booking?.method === "chat" && (
              <button
                onClick={handleChatNow}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-primary-5 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-primary-5/20 hover:bg-primary-10 active:scale-95"
              >
                <IoChatbubblesOutline size={18} />
                Chat Now
              </button>
            )}

            {/* Scheduled - Show Call Actions */}
            {booking?.status === "scheduled" && booking?.method === "call" && (
              <div className="space-y-2 w-full">
                <a
                  href={booking?.meeting?.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-primary-5 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-primary-5/20 hover:bg-primary-10 active:scale-95"
                >
                  <IoCall size={18} />
                  Join Call
                </a>
              </div>
            )}

            {booking?.status === "pending" && (
              <div className="w-full py-3 bg-amber-50/50 text-amber-600 rounded-xl px-2 text-xs font-bold text-center border border-amber-200/50">
                Awaiting Response
              </div>
            )}

            {/* Ended - Show Action Buttons */}
            {booking?.status === "ended" && (
              <div className="space-y-2 w-full">
                {/* View Recommendations Button */}
                <button
                  onClick={() => setShowRecommendationsModal(true)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-indigo-50 text-indigo-600 rounded-xl text-sm font-semibold transition-all hover:bg-indigo-100 active:scale-95 border border-indigo-200/50"
                >
                  <IoDocumentTextOutline size={18} />
                  View Recommendations
                </button>

                {/* Rate Astrologer Button */}
                {!booking?.review ? (
                  <Link
                    to={`/dashboard/user/rate-astrologer/${booking?.astrologer?._id}/${booking?._id}`}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-amber-50 text-amber-600 rounded-xl text-sm font-semibold transition-all hover:bg-amber-100 active:scale-95 border border-amber-200/50"
                  >
                    <IoStarOutline size={18} />
                    Rate Astrologer
                  </Link>
                ) : (
                  <div className="w-full px-5 py-3 bg-green-50 text-green-600 rounded-xl text-sm font-semibold text-center border border-green-200/50">
                    ✅ Already Rated
                  </div>
                )}

                {/* View Past Chat */}
                {booking?.method === "chat" && (
                  <button
                    onClick={handleChatNow}
                    className="w-full text-neutral-5 text-sm underline hover:text-primary-5 py-1"
                  >
                    View Past Conversations
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Reschedule Request Link - Below the card */}
        {canReschedule && (
          <div className="mt-4 pt-4 border-t border-neutral-20/50 flex items-center justify-center">
            <button
              onClick={() => setShowRescheduleModal(true)}
              className="flex items-center gap-2 text-xs text-neutral-10 hover:text-primary-5 transition-colors duration-200 group/reschedule"
            >
              <IoRefreshOutline
                size={14}
                className="group-hover/reschedule:rotate-180 transition-transform duration-500"
              />
              <span className="font-medium">
                Want to reschedule the call?{" "}
                <span className="text-primary-5 underline">Send Request</span>
              </span>
            </button>
          </div>
        )}

        {/* Pending Reschedule Request Message */}
        {booking?.meeting?.rescheduleRequest?.requestedTime &&
          !booking?.meeting?.rescheduleRequest?.isRescheduled && (
            <p className="text-xs text-neutral-10 text-center mt-5">
              Your reschedule request for{" "}
              <span className="font-semibold">
                {formatDateTime(
                  booking?.meeting?.rescheduleRequest?.requestedTime,
                )}
              </span>{" "}
              is pending approval.
            </p>
          )}
      </div>

      {/* Reschedule Modal */}
      <RescheduleCall
        consultationId={booking?._id}
        isModalOpen={showRescheduleModal}
        setIsModalOpen={setShowRescheduleModal}
      />

      {/* Recommendations Modal */}
      <RecommendationsModal
        isOpen={showRecommendationsModal}
        onClose={() => setShowRecommendationsModal(false)}
        astrologerName={booking?.astrologer?.displayName || "Astrologer"}
        recommendations={booking?.recommendations as string | null}
      />
    </>
  );
};

export default SessionHistoryCard;
