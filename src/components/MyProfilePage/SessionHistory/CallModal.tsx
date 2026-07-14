/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import {
  FaPhone,
  FaPhoneSlash,
  FaMicrophone,
  FaMicrophoneSlash,
  FaVolumeUp,
  FaVolumeMute,
} from "react-icons/fa";
import Modal from "../../Reusable/Modal/Modal";
import { useTwilio } from "../../../hooks/useTwilio";

interface CallModalProps {
  isOpen: boolean;
  onClose: () => void;
  callStatus: "incoming" | "ringing" | "connected" | "ended";
  callerName: string;
  callerImage?: string;
  twilioToken?: string;
  roomName?: string;
  onAccept?: () => void;
  onReject?: () => void;
  onEnd?: () => void;
  duration?: number;
}

const CallModal = ({
  isOpen,
  onClose,
  callStatus,
  callerName,
  callerImage,
  twilioToken = "",
  roomName = "",
  onAccept,
  onReject,
  onEnd,
  duration = 0,
}: CallModalProps) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [callDuration, setCallDuration] = useState(duration);

  // ✅ Twilio hook
  const { connectToRoom, disconnect, toggleMute, isConnected, checkAudioStatus, isMuted: twilioMuted } =
    useTwilio({
      token: twilioToken,
      roomName: roomName,
      onConnected: () => {
        console.log("✅ Twilio connected!");
      },
      onDisconnected: () => {
        console.log("❌ Twilio disconnected");
      },
      onError: (error) => {
        console.error("❌ Twilio error:", error);
      },
    });

  // ✅ Connect to room when call is accepted
  useEffect(() => {
    if (callStatus === "connected" && twilioToken && roomName) {
      connectToRoom();
    }
  }, [callStatus, twilioToken, roomName]);

  // ✅ Disconnect when call ends
  useEffect(() => {
    if (callStatus === "ended") {
      disconnect();
    }
  }, [callStatus]);


  useEffect(() => {
  if (callStatus === 'connected') {
    // Check audio status multiple times
    const timers = [
      setTimeout(() => checkAudioStatus(), 1000),
      setTimeout(() => checkAudioStatus(), 3000),
      setTimeout(() => checkAudioStatus(), 5000),
    ];
    
    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }
}, [callStatus, checkAudioStatus]);

  // ✅ Sync mute state
  useEffect(() => {
    setIsMuted(twilioMuted);
  }, [twilioMuted]);

  // ✅ Timer for active call
  useEffect(() => {
    let interval: any;
    if (callStatus === "connected") {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else if (callStatus === "ended" || callStatus === "incoming" || callStatus === "ringing") {
      if (interval) {
        clearInterval(interval);
      }
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [callStatus]);

  // ✅ Reset duration when call starts ringing
  useEffect(() => {
    if (callStatus === "ringing" || callStatus === "incoming") {
      setCallDuration(0);
    }
  }, [callStatus]);

  // ✅ Update internal duration when prop changes
  useEffect(() => {
    if (duration > 0 && callStatus === "connected") {
      setCallDuration(duration);
    }
  }, [duration, callStatus]);

  // Format duration as MM:SS
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleMute = () => {
    toggleMute();
    setIsMuted(!isMuted);
  };

  const handleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
    // if (onSpeaker) onSpeaker?.();
  };

  // Render content based on call status
  const renderContent = () => {
    // 🔔 Incoming Call
    if (callStatus === "incoming" || callStatus === "ringing") {
      return (
        <div className="flex flex-col items-center justify-center p-6">
          {/* Caller Image */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary-5 to-primary-10 flex items-center justify-center text-white text-3xl font-bold mb-4 overflow-hidden">
            {callerImage ? (
              <img
                src={callerImage}
                alt={callerName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span>{callerName?.charAt(0) || "?"}</span>
            )}
          </div>

          {/* Caller Name */}
          <h2 className="text-xl font-semibold text-neutral-5">
            {callerName || "Unknown Caller"}
          </h2>
          <p className="text-sm text-neutral-45 mb-6">
            {callStatus === "ringing" ? "Calling..." : "Incoming Call..."}
          </p>

          {/* Accept/Reject Buttons */}
          <div className="flex items-center gap-8">
            <button
              onClick={onReject}
              className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-all duration-200 shadow-lg hover:shadow-red-500/30"
            >
              <FaPhoneSlash size={24} />
            </button>
            {callStatus === "incoming" && (
              <button
                onClick={onAccept}
                className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center transition-all duration-200 shadow-lg hover:shadow-green-500/30"
              >
                <FaPhone size={24} />
              </button>
            )}
          </div>
        </div>
      );
    }

    // 📞 Active Call
    if (callStatus === "connected") {
      return (
        <div className="flex flex-col items-center justify-center p-6">
          {/* Caller Image */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary-5 to-primary-10 flex items-center justify-center text-white text-3xl font-bold mb-4 overflow-hidden">
            {callerImage ? (
              <img
                src={callerImage}
                alt={callerName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span>{callerName?.charAt(0) || "?"}</span>
            )}
          </div>

          {/* Caller Name */}
          <h2 className="text-xl font-semibold text-neutral-5">
            {callerName || "Unknown Caller"}
          </h2>

          {/* Duration Timer */}
          <div className="flex items-center gap-2 mt-2">
            <span className="text-sm text-neutral-45">Call Duration</span>
            <span className="text-sm font-semibold text-primary-5">
              {formatDuration(callDuration)}
            </span>
          </div>

          {/* Connection Status */}
          <p className="text-xs text-neutral-35 mt-1 mb-6 text-center max-w-48">
            {isConnected ? "🔊 Call connected" : "🔇 Connecting..."}
          </p>

          {/* Call Control Buttons */}
          <div className="flex items-center gap-4 mb-6">
            {/* Mute Button */}
            <button
              onClick={handleMute}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                isMuted
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-neutral-20 hover:bg-neutral-30 text-neutral-5"
              }`}
            >
              {isMuted ? <FaMicrophoneSlash size={20} /> : <FaMicrophone size={20} />}
            </button>

            {/* Speaker Button */}
            <button
              onClick={handleSpeaker}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                isSpeakerOn
                  ? "bg-primary-5 hover:bg-primary-10 text-white"
                  : "bg-neutral-20 hover:bg-neutral-30 text-neutral-5"
              }`}
            >
              {isSpeakerOn ? <FaVolumeUp size={20} /> : <FaVolumeMute size={20} />}
            </button>
          </div>

          {/* End Call Button */}
          <button
            onClick={onEnd}
            className="w-full py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-red-500/30 flex items-center justify-center gap-2"
          >
            <FaPhoneSlash size={18} />
            End Call
          </button>

          {/* Free Call Info */}
          <p className="text-xs text-neutral-35 mt-2">free call includes instant service.</p>
        </div>
      );
    }

    // 📌 Call Ended
    if (callStatus === "ended") {
      return (
        <div className="flex flex-col items-center justify-center p-6">
          <div className="w-20 h-20 rounded-full bg-neutral-20 flex items-center justify-center text-4xl mb-4">
            📞
          </div>
          <h2 className="text-xl font-semibold text-neutral-5">Call Ended</h2>
          <p className="text-sm text-neutral-45 mb-6">
            Duration: {formatDuration(callDuration)}
          </p>
          <button
            onClick={onClose}
            className="w-full py-3 bg-primary-5 hover:bg-primary-10 text-white rounded-xl font-semibold transition-all duration-200"
          >
            Close
          </button>
        </div>
      );
    }

    return null;
  };

  return (
    <Modal isModalOpen={isOpen} setIsModalOpen={onClose}>
      {renderContent()}
    </Modal>
  );
};

export default CallModal;