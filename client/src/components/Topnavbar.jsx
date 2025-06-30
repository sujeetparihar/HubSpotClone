import { useState } from "react";
import { Link } from "react-router-dom";
import { TbGlobeFilled, TbMessages } from "react-icons/tb";
import { IoMdContacts } from "react-icons/io";
import { IoIosSearch } from "react-icons/io";

const languages = ["English", "日本語", "Deutsch", "Español", "Português", "Français"];
const aboutOptions = [
  { label: "About Us", path: "/about-us" },
  { label: "Careers", path: "/careers" },
  { label: "Contact Us", path: "/contact" },
  { label: "Investor Relations", path: "/investors" },
  { label: "Management Team", path: "/team" },
];

const Topnavbar = () => {
  const [selectedLang, setSelectedLang] = useState("English");
  const [langOpen, setLangOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const handleLanguageSelect = (lang) => {
    setSelectedLang(lang);
    setLangOpen(false);
  };

  return (
    <div className="w-full h-[40px] px-4 md:px-20 bg-white flex items-center transition-all duration-300 ease-in-out">
      <div className="flex justify-between items-center w-full">
        {/* Left Section */}
        <ul className="flex flex-wrap gap-4 text-sm font-normal font-LexendDeca">
          {/* Language Selector */}
          <li className="relative">
            <button
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => setLangOpen(!langOpen)}
            >
              <TbGlobeFilled className="text-base" />
              {selectedLang}
              <svg
                className={`w-3 h-3 ml-1 transition-transform duration-200 ${
                  langOpen ? "rotate-180" : ""
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.29a.75.75 0 01.02-1.06z" />
              </svg>
            </button>

            {langOpen && (
              <ul className="absolute top-full left-0 mt-2 w-32 bg-white border rounded shadow-md z-100">
                <div className="absolute -top-2 left-6 w-4 h-4 bg-white border-l border-t rotate-45"></div>
                {languages.map((lang, i) => (
                  <li
                    key={i}
                    onClick={() => handleLanguageSelect(lang)}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                  >
                    {lang}
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li>
            <Link to="/high-contrast" className="cursor-pointer">
              High Contrast
            </Link>
          </li>

          <li>
            <Link to="/support" className="flex items-center gap-2 cursor-pointer">
              <TbMessages className="text-base" />
              Customer Support
            </Link>
          </li>

          <li>
            <Link to="/contact-sales" className="flex items-center gap-2 cursor-pointer">
              <IoMdContacts className="text-base" />
              Contact Sales
            </Link>
          </li>
        </ul>

        {/* Right Section */}
        <ul className="flex gap-5 text-sm font-normal font-LexendDeca items-center">
          <li>
            <Link to="/login" className="flex items-center gap-2 cursor-pointer">
              <IoIosSearch />
              Log in
            </Link>
          </li>

          {/* About Dropdown */}
          <li className="relative">
            <button
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => setAboutOpen(!aboutOpen)}
            >
              About
              <svg
                className={`w-3 h-3 transition-transform duration-200 ${
                  aboutOpen ? "rotate-180" : ""
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.29a.75.75 0 01.02-1.06z" />
              </svg>
            </button>

            {aboutOpen && (
              <ul className="absolute top-full right-0 mt-2 w-52 bg-white border rounded shadow-md z-100 text-sm font-medium text-gray-900">
                <div className="absolute -top-2 right-6 w-4 h-4 bg-white border-l border-t rotate-45"></div>
                {aboutOptions.map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.path}
                      className="block px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Topnavbar;
