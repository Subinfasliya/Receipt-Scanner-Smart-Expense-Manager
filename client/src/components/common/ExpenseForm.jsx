import React, { useState } from "react";
import InputField from "./InputField";
import Dropdown from "./Dropdown";
import { useCategoryStore } from "../../store/categoryStore";
import { LuPlus } from "react-icons/lu";
import Modal from "./Modal";
import AddCategoryModal from "../categoryModal/AddCategoryModal";

const ExpenseForm = ({ formData, onChange, categoryOptions, errors }) => {
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  
  const categories = useCategoryStore((state) => state.categories);


  const closeCategoryModal = () => {
    setIsCategoryModalOpen(false)
  }

  return (
    <>
      <InputField
        label="Merchant Name"
        id="merchant"
        name="merchant"
        error={errors.merchant}
        value={formData.merchant}
        onChange={(e) => onChange("merchant", e.target.value)}
      />

      {/* Date & Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          type="date"
          label="Date"
          name="date"
          error={errors.date}
          value={formData.date}
          onChange={(e) => onChange("date", e.target.value)}
        />

        <InputField
          type="time"
          label="Time"
          name="time"
          error={errors.time}
          value={formData.time}
          onChange={(e) => onChange("time", e.target.value)}
        />
      </div>

      <div className="mb-10">
        <label className="text-sm font-medium block mb-2">Category</label>
        <div className="flex gap-2">
          <div className="flex-1">
            <Dropdown
              options={categories}
              value={formData.category}
              error={errors.category}
              onChange={(value) => onChange("category", value)}
            />
          </div>

          <button
            type="button"
            className="border rounded-lg px-3 cursor-pointer hover:bg-violet-50"
            onClick={() => setIsCategoryModalOpen(true)}
          >
            <LuPlus size={20} />
          </button>
        </div>
      </div>
      <div>
        <InputField
          label="Total Amount"
          type="number"
          id="amount"
          name="amount"
          className="border"
          error={errors.amount}
          value={formData.amount}
          onChange={(e) => onChange("amount", Number(e.target.value))}
        />
      </div>

      <div className="mb-4">
        <label className="text-sm font-medium block mb-1">Notes</label>

        <textarea
          name="notes"
          rows={3}
          className="w-full border border-gray-300 rounded-lg shadow-sm px-4 p-3 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Add a note..."
          value={formData.note}
          onChange={(e) => onChange("note", e.target.value)}
        />
      </div>

      {/* Add new category Modal */}
      <Modal isOpen={isCategoryModalOpen} onClose={closeCategoryModal} title={"Add New Category"}>
            <AddCategoryModal onClose={closeCategoryModal}  onCategoryAdded={(categoryValue) => {onChange("category", categoryValue)}}  />
      </Modal>
    </>
  );
};

export default ExpenseForm;
