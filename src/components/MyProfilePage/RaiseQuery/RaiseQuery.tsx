import { useState } from "react";
import Button from "../../Reusable/Button/Button";
import Modal from "../../Reusable/Modal/Modal";
import RaiseQueryForm from "./RaiseQueryForm";
import { useGetMyRaisedQueriesQuery } from "../../../redux/Features/Query/queryApi";
import QueryCard from "./QueryCard";
import type { TQuery } from "../../../types/query.tyoe";
import { IoFlowerOutline } from "react-icons/io5";

const RaiseQuery = () => {
  const [isRaiseQueryModalOpen, setRaiseQueryModalOpen] =
    useState<boolean>(false);

  const { data } = useGetMyRaisedQueriesQuery({});
  const queries = data?.data?.data || ([] as TQuery[]);
  console.log(data?.data?.data || []);
  return (
    <div className="font-GeneralSans animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-neutral-5/80 tracking-tight">
            Queries
          </h3>
          <p className="text-sm text-neutral-10 font-Satoshi mt-1">
            Track and manage your queries.
          </p>
        </div>
        <Button
          onClick={() => setRaiseQueryModalOpen(true)}
          label="Raise Query"
        />
      </div>

      <div className="space-y-6">
        {queries?.map((query: TQuery) => (
          <QueryCard key={query?._id} query={query} />
        ))}
      </div>

      {queries?.length === 0 && (
        <div className="py-24 text-center bg-white rounded-4xl border border-dashed border-neutral-20">
          <div className="w-20 h-20 bg-primary-5/5 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-5/30">
            <IoFlowerOutline size={40} />
          </div>
          <h4 className="text-lg font-bold text-neutral-5">No Queries</h4>
          <p className="text-neutral-10 text-sm mt-1">
            You have not raised any queries
          </p>
        </div>
      )}

      <Modal
        isModalOpen={isRaiseQueryModalOpen}
        setIsModalOpen={setRaiseQueryModalOpen}
      >
        <h2 className="text-xl font-Satoshi font-semibold text-center text-neutral-5 mb-6">
          Update Personal Information
        </h2>
        <RaiseQueryForm onClose={() => setRaiseQueryModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default RaiseQuery;
