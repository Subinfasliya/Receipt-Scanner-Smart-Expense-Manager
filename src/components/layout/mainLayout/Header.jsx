import { Link, useMatches, useNavigate } from "react-router";
import { useAuth } from "../../../context/AuthContext";
import { BsList } from "react-icons/bs";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import Modal from "../../common/Modal"
import LogoutModal from "../../common/LogoutModal";

const Header = ({ setOpen }) => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const navigate = useNavigate();
  const matches = useMatches();
  const name = `${user.firstName} ${user.lastName}`;

  const currentMach = matches[matches.length - 1];

  const title = currentMach?.handle?.title || "";
  const subtitle = currentMach?.handle?.subtitle || "";

const handleLogout = async () => {
  try {
    setIsLoggingOut(true);

    logout(); 

    navigate("/login");
  } finally {
    setIsLoggingOut(false);
    setIsLogoutOpen(false);
  }
};

  return (
    <>
      <div className="h-20 bg-white rounded-xl shadow-sm mb-6 flex items-center justify-between px-4 md:px-6">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-3">
          {/* Hamburger (Mobile Only) */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setOpen((prev) => !prev)}
          >
            <BsList size={24} />
          </button>

          {/* Title Section */}
          <div>
            <h2 className="text-xl font-bold">{title}</h2>

            <span className="text-sm text-gray-500">
              {subtitle === "Welcome Back" ? `${subtitle}, ${name}` : subtitle}
            </span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative gap-4 items-center">
          <button
            className="flex gap-2 items-center  px-3 py-2 rounded-lg hover:bg-gray-100"
            onClick={() => setDropdownOpen((prev) => !prev)}
          >
            {/* <div className="flex gap-2 items-center  px-3 py-2 rounded-lg hover:bg-gray-100"> */}
            <div className="rounded-full w-10 h-10 flex justify-center items-center bg-[#EDE9FE] text-[#7C3AED] font-bold">
              <p>{name.charAt(0)?.toUpperCase() || "U"}</p>
            </div>

            <p className="hidden sm:block">{name}</p>
            <FaChevronDown
              className={`transition-transform ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
            {/* </div> */}
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-[#7C3AED] rounded-lg shadow-lg overflow-hidden">
              <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Settings
              </button>

              <button
                onClick={() => setIsLogoutOpen(true)}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-500"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* logout Modal */}

      <Modal
        isOpen={isLogoutOpen}
        onClose={() => setIsLogoutOpen(false)}
        title="Confirm Logout"
      >
        <LogoutModal
          onClose={() => setIsLogoutOpen(false)}
          onLogout={handleLogout}
          isLoading={isLoggingOut}
        />
      </Modal>
    </>
  );
};

export default Header;
