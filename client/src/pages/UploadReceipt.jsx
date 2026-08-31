


import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { LuCloudUpload, LuImage, LuLoaderCircle } from "react-icons/lu";

import { scanReceipt } from "../services/ocrService";
import { parseReceipt } from "../services/parserService";
import { useFormStore } from "../store/expenseStore";

const UploadReceipt = () => {
  const setFormData = useFormStore((state) => state.setFormData);
  const setImage = useFormStore((state) => state.setImage);

  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    const f = e.target.files[0];

    if (!f) return;

    setFile(f);

    const reader = new FileReader();

    reader.onload = () => setPreview(reader.result);

    reader.readAsDataURL(f);
  };

  const handleUpload = async () => {
    if (!file) {
      toast.warning("Please select a receipt.");
      return;
    }

    try {
      setIsUploading(true);

      setImage(preview);

      const result = await scanReceipt(file);

      const parsedData = parseReceipt(result);

      setFormData(parsedData);

      toast.success("Receipt scanned successfully.");

      navigate("/app/review-receipt");
    } catch (error) {
      console.error(error);

      toast.error("Unable to scan receipt. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

        {/* Header */}

        <div className="border-b px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Upload Receipt
          </h1>

          <p className="text-gray-500 mt-2">
            Upload a receipt image and we'll automatically extract the expense details.
          </p>
        </div>

        {/* Content */}

        <div className="p-8 space-y-6">

          {/* Upload */}

          <div>

            <label className="block text-sm font-medium mb-3">
              Receipt Image
            </label>

            <label
              className="
                flex
                flex-col
                items-center
                justify-center
                border-2
                border-dashed
                border-violet-300
                rounded-2xl
                bg-violet-50
                hover:bg-violet-100
                transition
                cursor-pointer
                p-10
              "
            >
              <LuCloudUpload
                size={42}
                className="text-violet-600 mb-3"
              />

              <p className="font-semibold text-gray-700">
                Click to choose a receipt
              </p>

              <p className="text-sm text-gray-500 mt-1">
                PNG, JPG or JPEG
              </p>

              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

          </div>

          {/* Preview */}

          {preview && (
            <div>

              <h3 className="font-semibold text-gray-800 mb-3">
                Receipt Preview
              </h3>

              <div className="border rounded-2xl overflow-hidden bg-gray-50">

                <img
                  src={preview}
                  alt="Receipt Preview"
                  className="w-full max-h-[450px] object-contain"
                />

                <div className="flex justify-between items-center px-5 py-4 border-t bg-white">

                  <div className="flex items-center gap-3">

                    <LuImage
                      size={22}
                      className="text-violet-600"
                    />

                    <div>
                      <p className="font-medium">
                        {file?.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {(file?.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </div>
          )}

          {/* Upload Button */}

          <button
            onClick={handleUpload}
            disabled={isUploading}
            className="
              w-full
              bg-violet-600
              hover:bg-violet-700
              disabled:bg-violet-300
              disabled:cursor-not-allowed
              text-white
              rounded-xl
              py-3.5
              font-semibold
              transition
              flex
              items-center
              justify-center
              gap-3
            "
          >
            {isUploading ? (
              <>
                <LuLoaderCircle
                  size={20}
                  className="animate-spin"
                />

                Scanning Receipt...
              </>
            ) : (
              <>
                <LuCloudUpload size={20} />

                Upload & Scan Receipt
              </>
            )}
          </button>

        </div>

      </div>

    </div>
  );
};

export default UploadReceipt;