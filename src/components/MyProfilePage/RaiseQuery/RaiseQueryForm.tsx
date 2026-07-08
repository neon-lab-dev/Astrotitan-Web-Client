import { useForm } from "react-hook-form";
import Button from "../../Reusable/Button/Button";
import SelectDropdown from "../../Reusable/SelectDropdown/SelectDropdown";
import TextInput from "../../Reusable/TextInput/TextInput";
import { ICONS } from "../../../assets";
import { useRaiseQueryMutation } from "../../../redux/Features/Query/queryApi";
import Textarea from "../../Reusable/TextArea/TextArea";
import { useState } from "react";

type TFormData = {
  issueType: string;
  subject: string;
  description: string;
};

const RaiseQueryForm = ({ onClose }: { onClose: () => void }) => {
  const issueTypeOptions = [
    { label: "Account", value: "account" },
    { label: "Payment", value: "payment" },
    { label: "Product", value: "product" },
    { label: "Puja", value: "puja" },
    { label: "Consultation", value: "consultation" },
    { label: "Astrology", value: "astrology" },
    { label: "Technical", value: "technical" },
    { label: "Report", value: "report" },
    { label: "Refund", value: "refund" },
    { label: "Cancellation", value: "cancellation" },
    { label: "Delivery", value: "delivery" },
    { label: "Feedback", value: "feedback" },
    { label: "Other", value: "other" },
  ];

  const [raiseQuery, { isLoading }] = useRaiseQueryMutation();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TFormData>();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
  };

  const handleRaiseQuery = async (data: TFormData) => {
    try {
      const formData = new FormData();
      formData.append("issueType", data.issueType);
      formData.append("subject", data.subject);
      formData.append("description", data.description);

      if (selectedFile) {
        formData.append("attachments", selectedFile);
      }

      const response = await raiseQuery(formData).unwrap();
      if (response?.success) {
        onClose();
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleRaiseQuery)} className="space-y-5">
      <TextInput
        label="Subject"
        placeholder="Enter your subject"
        error={errors.subject}
        {...register("subject", {
          required: "Subject is required",
        })}
      />

      <SelectDropdown
        label="Issue Type"
        error={errors.issueType}
        options={issueTypeOptions}
        {...register("issueType", {
          required: "Issue type is required",
        })}
      />

      <Textarea
        label="Description"
        placeholder="Please explain your issue in brief"
        error={errors.description}
        {...register("description", {
          required: "Description is required",
        })}
      />

      {/* File Input */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-neutral-10">
          Attachment (Optional)
        </label>
        <input
          type="file"
          onChange={handleFileChange}
          className="w-full px-4 py-2 rounded-lg border border-neutral-35/60 focus:outline-none focus:border-primary-5 transition duration-300 bg-white"
          accept="image/*,.pdf,.doc,.docx"
        />
        {selectedFile && (
          <p className="text-xs text-green-600">
            Selected: {selectedFile.name} (
            {(selectedFile.size / 1024).toFixed(1)} KB)
          </p>
        )}
      </div>

      <Button
        type="submit"
        label="Submit"
        rightIcon={ICONS.arrowRight}
        className="w-full"
        isLoading={isLoading}
        isDisabled={isLoading}
      />
    </form>
  );
};

export default RaiseQueryForm;
