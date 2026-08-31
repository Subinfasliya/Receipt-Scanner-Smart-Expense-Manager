import { LuLogOut } from "react-icons/lu";

const LogoutModal = ({ onClose, onLogout, isLoading = false }) => {
  return (
    <div className="space-y-6">
      {/* Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
          <LuLogOut size={36} className="text-red-600" />
        </div>
      </div>

      {/* Message */}
      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-800">
          Logout
        </h2>

        <p className="mt-2 text-gray-500">
          Are you sure you want to logout?
        </p>

        <p className="text-sm text-gray-400 mt-1">
          You will need to sign in again to access your account.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="
            flex-1
            border
            border-gray-300
            rounded-xl
            py-3
            font-medium
            hover:bg-gray-100
            transition
            disabled:opacity-50
            cursor-pointer
          "
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={onLogout}
          disabled={isLoading}
          className="
            flex-1
            bg-red-600
            hover:bg-red-700
            text-white
            rounded-xl
            py-3
            font-medium
            transition
            disabled:opacity-60
            disabled:cursor-not-allowed
            flex
            items-center
            justify-center
            gap-2
            cursor-pointer
          "
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeOpacity="0.3"
                />

                <path
                  d="M22 12a10 10 0 00-10-10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>

              Logging out...
            </>
          ) : (
            <>
              <LuLogOut size={18} />
              Logout
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default LogoutModal;