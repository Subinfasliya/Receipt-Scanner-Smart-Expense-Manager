import { useState } from "react";
import { useExpenseStore, useFormStore } from "../store/expenseStore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import InputField from "../components/common/InputField";
import Dropdown from "../components/common/Dropdown";
import ExpenseForm from "../components/common/ExpenseForm";
import { expenseSchema } from "../validation/expenseSchema";
import { validateExpense } from "../validation/validateExpense";
import { validateExpenseField } from "../validation/validateField";
import { useCategoryStore } from "../store/categoryStore";



const ReviewReceipt = () => {
  const [errors, setErrors] = useState({});

  const formData = useFormStore((state) => state.formData);
  const setField = useFormStore((state) => state.setField);
  const resetForm = useFormStore((state) => state.resetForm);
  const addExpense = useExpenseStore((state) => state.addExpense);
  const image = useFormStore((state) => state.image);
  const categories = useCategoryStore((state) => state.categories)

  const navigate = useNavigate();

  const hasImage = Boolean(image);


  const handleFieldChange = async (field, value) => {
    setField(field, value);
    const error = await validateExpenseField(
    field,
    value,
    formData
  );

  setErrors((prev) => ({
    ...prev,
    [field]: error,
  }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const result = await validateExpense(formData)

    if(!result.isValid){
      setErrors(result.errors);
      return
    }

    addExpense(formData);
    toast.success("Expense Added");
    resetForm();
    navigate("/app/expenses");
  };

  const handleCancel = () => {
    resetForm();
    navigate("/app/upload-receipt");
  };

  return (
    <>
      <div className="p-6 ">
        <div className="bg-white rounded-xl p-5">
          <div
            className={` grid gap-6 ${hasImage ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1"} `}
          >
            {hasImage && (
              <div className="border rounded-xl overflow-hidden p-4">
                <h3 className="font-semibold mb-4 text-md">Receipt Preview</h3>

                <div className="flex justify-center ">
                  <img
                    src={image}
                    alt="Receipt Image"
                    className="max-h-[400px] object-contain"
                  />
                </div>
              </div>
            )}

            <div
              className={`p-4 ${!hasImage ? "max-w-5xl mx-auto w-[650px] border border-[#7C3AED] rounded-xl p-6" : ""}`}
            >
              <h3
                className={`${hasImage ? "font-semibold mb-4 text-lg" : "text-xl my-4 text-center font-semibold"}`}
              >
                {hasImage ? "Extracted Details" : "Add Expense"}
              </h3>
              <div className="gap-4">
              
                <form onSubmit={handleFormSubmit}>
                  {/* Expense Form */}
                  <ExpenseForm
                    formData={formData}
                    errors={errors}
                    onChange={handleFieldChange}
                    categoryOptions={categories}
                  />

                  <div className="flex justify-between gap-3 mt-6">
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="border px-5 py-2 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-[#7C3AED] text-white px-5 py-2 rounded-lg cursor-pointer"
                    >
                      Save Expense
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default ReviewReceipt;
