import {
  IoInformationCircleOutline,
  IoTimeOutline,
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoHelpCircleOutline,
  IoDocumentTextOutline,
  IoCalendarOutline,
} from "react-icons/io5";
import { FaTag } from "react-icons/fa";
import type { TQuery } from "../../../types/query.tyoe";

const QueryCard = ({ query }: { query: TQuery }) => {
  // Map status to display labels
  const getDisplayStatus = (status: string) => {
  switch (status) {
    case "pending":
      return "Pending";
    case "inProgress":
      return "In Progress";
    case "resolved":
      return "Resolved";
    case "rejected":
      return "Rejected";
    default:
      return status || "Unknown";
  }
};

const getStatusStyles = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-amber-50 text-amber-600 border-amber-100";
    case "inProgress":
      return "bg-blue-50 text-blue-600 border-blue-100";
    case "resolved":
      return "bg-green-50 text-green-600 border-green-100";
    case "rejected":
      return "bg-red-50 text-red-600 border-red-100";
    default:
      return "bg-neutral-20 text-neutral-10 border-neutral-30";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "pending":
      return <IoTimeOutline size={12} />;
    case "inProgress":
      return <IoTimeOutline size={12} />; // Or use a different icon like <IoRefreshOutline size={12} />
    case "resolved":
      return <IoCheckmarkCircleOutline size={12} />;
    case "rejected":
      return <IoCloseCircleOutline size={12} />;
    default:
      return null;
  }
};

  const getIssueTypeLabel = (issueType: string) => {
    switch (issueType) {
      case "cancellation":
        return "Cancellation";
      case "refund":
        return "Refund";
      case "technical":
        return "Technical Issue";
      case "general":
        return "General Query";
      default:
        return issueType || "General";
    }
  };

  const getIssueTypeStyles = (issueType: string) => {
    switch (issueType) {
      case "cancellation":
        return "bg-red-50 text-red-600 border-red-100";
      case "refund":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "technical":
        return "bg-purple-50 text-purple-600 border-purple-100";
      default:
        return "bg-neutral-20 text-neutral-10 border-neutral-30";
    }
  };

  const labelTextStyle = "text-[13px] font-medium text-neutral-10";
  const valueTextStyle = "font-medium text-neutral-5";

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="group bg-white border border-neutral-20 rounded-4xl p-6 md:p-8 hover:shadow-xl hover:shadow-neutral-20/40 transition-all duration-300 font-GeneralSans">
      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <h4 className="text-lg font-semibold text-neutral-5">
              #{query?.ticketId || "N/A"}
            </h4>
            <span
              className={`px-3 py-1 rounded-lg border text-[10px] font-medium uppercase tracking-wider flex items-center gap-1.5 ${getIssueTypeStyles(query.issueType)}`}
            >
              <FaTag size={10} />
              {getIssueTypeLabel(query.issueType)}
            </span>
          </div>
          <div
            className={`px-3 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${getStatusStyles(query.status)}`}
          >
            {getStatusIcon(query.status)}
            {getDisplayStatus(query.status)}
          </div>
        </div>

        {/* Subject */}
        <div className="mb-3">
          <p className={labelTextStyle}>Subject</p>
          <p className="text-base font-semibold text-neutral-5">
            {query?.subject || "N/A"}
          </p>
        </div>

        {/* Description */}
        <div className="mb-6">
          <p className={labelTextStyle}>Description</p>
          <p className="text-neutral-5 leading-relaxed">
            "{query?.description || "No description provided"}"
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-20/30 flex items-center justify-center text-primary-5">
              <IoCalendarOutline size={16} />
            </div>
            <div>
              <p className={labelTextStyle}>Raised On</p>
              <p className={valueTextStyle}>{formatDate(query?.createdAt)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-20/30 flex items-center justify-center text-primary-5">
              <IoDocumentTextOutline size={16} />
            </div>
            <div>
              <p className={labelTextStyle}>Ticket ID</p>
              <p className={valueTextStyle}>{query?.ticketId || "N/A"}</p>
            </div>
          </div>
        </div>

        {/* Attachments Callout */}
        {query?.attachments && query.attachments.length > 0 && (
          <div className="bg-neutral-20/20 border border-neutral-20/50 rounded-2xl p-4 flex gap-3">
            <IoInformationCircleOutline
              className="shrink-0 text-primary-5"
              size={20}
            />
            <div>
              <p className="text-[11px] font-bold text-neutral-5 uppercase tracking-wider mb-1">
                Attachments
              </p>
              <div className="flex flex-wrap gap-2">
                {query.attachments.map((attachment: string, index: number) => (
                  <a
                    key={index}
                    href={attachment}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary-5 hover:underline font-medium"
                  >
                    Attachment {index + 1}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Admin Response (if any) */}
        {query?.adminFeedback && (
          <div className="mt-4 bg-primary-5/5 border border-primary-5/20 rounded-2xl p-4 flex gap-3">
            <IoHelpCircleOutline
              className="shrink-0 text-primary-5"
              size={20}
            />
            <div>
              <p className="text-[11px] font-bold text-primary-5 uppercase tracking-wider mb-1">
                Admin Response
              </p>
              <p className="text-sm text-neutral-10 leading-relaxed font-Satoshi">
                {query?.adminFeedback}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QueryCard;