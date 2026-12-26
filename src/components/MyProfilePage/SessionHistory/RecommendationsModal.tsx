import { IoCloseCircleOutline, IoDocumentTextOutline } from "react-icons/io5";

interface RecommendationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  astrologerName: string;
  recommendations: string | null;
}

const RecommendationsModal = ({
  isOpen,
  onClose,
  astrologerName,
  recommendations,
}: RecommendationsModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-6 max-w-lg w-full mx-4 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
              <IoDocumentTextOutline className="text-indigo-600" size={20} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-neutral-5">
                Recommendations
              </h3>
              <p className="text-xs text-neutral-10">
                Provided by {astrologerName}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-neutral-10 hover:text-neutral-5 transition-colors"
          >
            <IoCloseCircleOutline size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {recommendations ? (
            <div className="prose prose-sm max-w-none">
              <div className="bg-indigo-50/30 rounded-xl p-4 border border-indigo-100/50">
                <div className="whitespace-pre-wrap text-sm text-neutral-7 leading-relaxed">
                  {recommendations}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-neutral-10">
              <p className="text-sm">
                No recommendations available for this consultation yet.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-neutral-20/50">
          <button
            onClick={onClose}
            className="w-full py-3 bg-primary-5 text-white rounded-xl font-semibold text-sm hover:bg-primary-10 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecommendationsModal;
