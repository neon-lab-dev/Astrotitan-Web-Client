/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useRef } from "react";
import { IoReceiptOutline, IoFilterOutline } from "react-icons/io5";
import SessionHistoryCard from "./SessionHistoryCard";
import {
  useGetMyConsultationBookingsQuery,
  useStartCallMutation,
  useAcceptCallMutation,
  useRejectCallMutation,
  useEndCallMutation,
} from "../../../redux/Features/Consultation/consultationApi";
import type { TConsultation } from "../../../types/consultation.type";
import Loader from "../../Shared/Loader/Loader";
import CallModal from "./CallModal";
import { IMAGES } from "../../../assets";
import { useSelector } from "react-redux";
import { useCurrentUser } from "../../../redux/Features/Auth/authSlice";
import toast from "react-hot-toast";
import { useConsultationSocket } from "../../../useConsultationSocket";

const SessionHistory = () => {
  const [status, setStatus] = useState("All");
  const { data, isLoading } = useGetMyConsultationBookingsQuery({ status });
  const bookings = data?.data?.data || [];

  // Call state
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [callStatus, setCallStatus] = useState<
    "incoming" | "ringing" | "connected" | "ended"
  >("incoming");
  const [callerName, setCallerName] = useState("");
  const [callerImage, setCallerImage] = useState("");
  const [currentConsultationId, setCurrentConsultationId] = useState<
    string | null
  >(null);
  const [callDuration, setCallDuration] = useState(0);
  const timerRef = useRef<any>(null);
  const [twilioToken, setTwilioToken] = useState("");
  const [roomName, setRoomName] = useState("");

  const user = useSelector(useCurrentUser);
  const { socket } = useConsultationSocket();

  // RTK Query mutations
  const [startCall] = useStartCallMutation();
  const [acceptCall] = useAcceptCallMutation();
  const [rejectCall] = useRejectCallMutation();
  const [endCall] = useEndCallMutation();

  // ✅ Format duration helper
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // ✅ Socket event listeners
  useEffect(() => {
    if (!socket) return;

    // ✅ Listen for incoming call
    const handleIncomingCall = (data: any) => {
      console.log("📞 Incoming call:", data);
      setCallerName(data.callerName || "Unknown Caller");
      setCallerImage(data.callerImage || IMAGES.rahul);
      setCurrentConsultationId(data.consultationId);
      setCallStatus("incoming");
      setCallModalOpen(true);
      setRoomName(data.roomName || "");
      // Play sound or vibrate here
    };

    // ✅ Call accepted
    const handleCallAccepted = (data: any) => {
      console.log("✅ Call accepted:", data);
      setCallStatus("connected");
      toast.success("Call connected!");
      setRoomName(data.roomName || "");
      // Start timer
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    };

    // ✅ Call rejected
    const handleCallRejected = (data: any) => {
      console.log("❌ Call rejected:", data);
      setCallStatus("ended");
      toast.error("Call was rejected");
      setTimeout(() => {
        setCallModalOpen(false);
        setCallStatus("incoming");
        setCallDuration(0);
        setTwilioToken("");
        setRoomName("");
      }, 2000);
    };

    // ✅ Call ended
    const handleCallEnded = (data: any) => {
      console.log("📞 Call ended:", data);
      setCallStatus("ended");
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      toast.success(`Call ended (Duration: ${formatDuration(callDuration)})`);
      setTimeout(() => {
        setCallModalOpen(false);
        setCallStatus("incoming");
        setCallDuration(0);
        setCurrentConsultationId(null);
        setTwilioToken("");
        setRoomName("");
      }, 3000);
    };

    // ✅ Call error
    const handleCallError = (data: any) => {
      console.error("❌ Call error:", data);
      toast.error(data.message || "Call failed");
      setCallModalOpen(false);
      setCallStatus("incoming");
      setCallDuration(0);
      setTwilioToken("");
      setRoomName("");
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };

    socket.on("incoming-call", handleIncomingCall);
    socket.on("call-accepted", handleCallAccepted);
    socket.on("call-rejected", handleCallRejected);
    socket.on("call-ended", handleCallEnded);
    socket.on("call-error", handleCallError);

    return () => {
      socket.off("incoming-call", handleIncomingCall);
      socket.off("call-accepted", handleCallAccepted);
      socket.off("call-rejected", handleCallRejected);
      socket.off("call-ended", handleCallEnded);
      socket.off("call-error", handleCallError);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [socket]);

  // ✅ Start a call
  const handleStartCall = async (
    consultationId: string,
    receiverId: string,
    receiverName: string,
  ) => {
    try {
      setCallerName(receiverName);
      setCurrentConsultationId(consultationId);
      setCallStatus("ringing");
      setCallModalOpen(true);

      const payload = {
        consultationId,
        receiverId,
      };

      const response = await startCall(payload).unwrap();

      if (response.success) {
        setTwilioToken(response.data?.callerToken || "");
        setRoomName(response.data?.roomName || "");
        toast.success("Calling...");
      }
    } catch (error: any) {
      console.error("Error starting call:", error);
      toast.error(error?.data?.message || "Failed to start call");
      setCallModalOpen(false);
      setCallStatus("incoming");
    }
  };

  // ✅ Accept call
  const handleAccept = async () => {
    if (!currentConsultationId) return;
    try {
      const response = await acceptCall({
        consultationId: currentConsultationId,
      }).unwrap();
      if (response.success) {
        setCallStatus("connected");
        setTwilioToken(response.data?.receiverToken || "");
        setRoomName(response.data?.roomName || "");
      }
    } catch (error: any) {
      console.error("Error accepting call:", error);
      toast.error(error?.data?.message || "Failed to accept call");
    }
  };

  // ✅ Reject call
  const handleReject = async () => {
    if (!currentConsultationId) return;
    try {
      const response = await rejectCall({
        consultationId: currentConsultationId,
      }).unwrap();
      if (response.success) {
        setCallStatus("ended");
        setTimeout(() => {
          setCallModalOpen(false);
          setCallStatus("incoming");
          setCallDuration(0);
          setCurrentConsultationId(null);
          setTwilioToken("");
          setRoomName("");
        }, 1000);
      }
    } catch (error: any) {
      console.error("Error rejecting call:", error);
      toast.error(error?.data?.message || "Failed to reject call");
      setCallModalOpen(false);
    }
  };

  // ✅ End call
  const handleEnd = async () => {
    if (!currentConsultationId) return;
    try {
      const response = await endCall({
        consultationId: currentConsultationId,
      }).unwrap();
      if (response.success) {
        setCallStatus("ended");
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        toast.success(`Call ended (Duration: ${formatDuration(callDuration)})`);
        setTimeout(() => {
          setCallModalOpen(false);
          setCallStatus("incoming");
          setCallDuration(0);
          setCurrentConsultationId(null);
          setTwilioToken("");
          setRoomName("");
        }, 2000);
      }
    } catch (error: any) {
      console.error("Error ending call:", error);
      toast.error(error?.data?.message || "Failed to end call");
      setCallModalOpen(false);
    }
  };

  // ✅ Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-150 flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="font-GeneralSans animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header with Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-neutral-5/80 tracking-tight">
            My Bookings
          </h3>
          <p className="text-sm text-neutral-10 font-Satoshi mt-1">
            Manage your current and past consultations
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <IoFilterOutline
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-10"
              size={16}
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="pl-9 pr-4 py-2.5 bg-white border border-neutral-20 rounded-xl text-sm font-semibold text-neutral-5 outline-none focus:border-primary-5 appearance-none cursor-pointer hover:bg-neutral-20/10 transition-colors"
            >
              <option value="All">All Bookings</option>
              <option value="Accepted">Accepted</option>
              <option value="Pending">Pending</option>
              <option value="Ended">Ended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Session History List */}
      <div className="space-y-4">
        {bookings?.map((booking: TConsultation) => (
          <SessionHistoryCard
            key={booking?._id}
            booking={booking}
            onStartCall={handleStartCall}
          />
        ))}
      </div>

      {/* Empty State */}
      {bookings?.length === 0 && (
        <div className="py-24 text-center animate-in fade-in zoom-in duration-300">
          <div className="w-16 h-16 bg-primary-5 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-20">
            <IoReceiptOutline size={30} />
          </div>
          <h4 className="text-lg font-bold text-neutral-5">
            No {status !== "All" ? status.toLowerCase() : ""} bookings
          </h4>
          <p className="text-neutral-10 text-sm mt-1">
            Refine your filter or start a new consultation.
          </p>
          <button
            onClick={() => setStatus("All")}
            className="mt-6 text-sm font-bold text-primary-5 hover:underline"
          >
            Show all bookings
          </button>
        </div>
      )}

      {/* Call Modal */}
      <CallModal
        isOpen={callModalOpen}
        onClose={() => {
          setCallModalOpen(false);
          setCallStatus("incoming");
          setCallDuration(0);
          setCurrentConsultationId(null);
          setTwilioToken("");
          setRoomName("");
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
        }}
        callStatus={callStatus}
        callerName={callerName}
        callerImage={callerImage}
        twilioToken={twilioToken}
        roomName={roomName}
        onAccept={handleAccept}
        onReject={handleReject}
        onEnd={handleEnd}
        duration={callDuration}
      />
    </div>
  );
};

export default SessionHistory;