/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, type Dispatch } from "react";
import Button from "../../Reusable/Button/Button";
import Modal from "../../Reusable/Modal/Modal";
import { useSendRescheduleRequestMutation } from "../../../redux/Features/Consultation/consultationApi";
import toast from "react-hot-toast";
import { ICONS } from "../../../assets";

type TRescheduleCallProps = {
  consultationId: string;
  isModalOpen: boolean;
  setIsModalOpen: Dispatch<React.SetStateAction<boolean>>;
};
const RescheduleCall: React.FC<TRescheduleCallProps> = ({
  consultationId,
  isModalOpen,
  setIsModalOpen,
}) => {
  const [rescheduleReason, setRescheduleReason] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  const [sendRescheduleRequest, { isLoading: isSubmitting }] =
    useSendRescheduleRequestMutation();

  const handleRescheduleSubmit = async () => {
    if (!selectedDate || !selectedTime) {
      toast.error("Please select a new date and time");
      return;
    }

    if (!rescheduleReason.trim()) {
      toast.error("Please provide a reason for rescheduling");
      return;
    }

    try {
      const newDateTime = new Date(`${selectedDate}T${selectedTime}:00`);

      const payload = {
        requestedTime: newDateTime.toISOString(),
        reason: rescheduleReason.trim(),
      };
      const result = await sendRescheduleRequest({
        id: consultationId,
        data: payload,
      }).unwrap();

      if (result.success) {
        toast.success("Reschedule request sent successfully!");
        setIsModalOpen(false);
        setRescheduleReason("");
        setSelectedDate("");
        setSelectedTime("");
      }
    } catch (error: any) {
      console.error("Error sending reschedule request:", error);
      toast.error(error?.data?.message || "Failed to send reschedule request");
    }
  };
  return (
    <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}>
      <div className="font-Satoshi">
        <h2 className="text-xl font-semibold text-neutral-5 font-Satoshi">
          Request Reschedule
        </h2>

        <div className="mt-5 space-y-4">
          {/* New Date & Time */}
          <div>
            <label className="text-xs font-medium text-neutral-5 block mb-1">
              New Date & Time
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-2 border border-neutral-20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-5/20 focus:border-primary-5"
              />
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="px-3 py-2 border border-neutral-20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-5/20 focus:border-primary-5"
              />
            </div>
          </div>

          {/* Reason */}
          <div>
            <label className="text-xs font-medium text-neutral-5 block mb-1">
              Reason for Reschedule
            </label>
            <textarea
              value={rescheduleReason}
              onChange={(e) => setRescheduleReason(e.target.value)}
              placeholder="Please explain why you want to reschedule..."
              className="w-full px-3 py-2 border border-neutral-20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-5/20 focus:border-primary-5 resize-none min-h-20"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              label="Cancel"
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
              className="text-sm 2xl:text-sm px-4 2xl:px-6 py-2.5"
            />
            <Button
              label="Send Request"
              rightIcon={ICONS.arrowRight}
              type="button"
              variant="primary"
              onClick={handleRescheduleSubmit}
              isDisabled={isSubmitting}
              isLoading={isSubmitting}
              className="text-sm 2xl:text-sm px-4 2xl:px-6 py-2.5"
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default RescheduleCall;
