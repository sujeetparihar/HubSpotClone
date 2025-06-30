import { useState } from "react";
import { TbGlobeFilled, TbMessages } from "react-icons/tb";
import { IoMdContacts } from "react-icons/io";
import { IoIosSearch } from "react-icons/io";

const languages = ["English", "日本語", "Deutsch", "Español", "Português", "Français"];
const aboutOptions = [
  "About Us",
  "Careers",
  "Contact Us",
  "Investor Relations",
  "Management Team",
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
    <div className="w-full py-4 px-4 md:px-20 bg-white shadow-sm">
      <div className="flex justify-between items-center relative">
        {/* Left Section */}
        <ul className="flex flex-wrap gap-4 text-sm font-normal font-LexendDeca">
          {/* Language Selector */}
          <li className="relative cursor-pointer flex items-center gap-1" onClick={() => setLangOpen(!langOpen)}>
            <TbGlobeFilled className="text-base" />
            {selectedLang}
            <svg
              className={`w-3 h-3 ml-1 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.29a.75.75 0 01.02-1.06z" />
            </svg>

            {/* Language Dropdown */}
            {langOpen && (
              <ul className="absolute top-full left-0 mt-2 w-32 bg-white border rounded shadow-md z-50">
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

          <li>High Contrast</li>

          <li className="flex items-center gap-2 cursor-pointer">
            <TbMessages className="text-base" />
            Customer Support
          </li>

          <li className="flex items-center gap-2 cursor-pointer">
            <IoMdContacts className="text-base" />
            Contact Sales
          </li>
        </ul>

        {/* Right Section */}
        <ul className="flex gap-5 text-sm font-normal font-LexendDeca items-center">
          <li className="flex items-center gap-2 cursor-pointer">
            <IoIosSearch />
            Log in
          </li>

          {/* About Dropdown */}
          <li className="relative cursor-pointer flex items-center gap-1" onClick={() => setAboutOpen(!aboutOpen)}>
            About
            <svg
              className={`w-3 h-3 transition-transform duration-200 ${aboutOpen ? "rotate-180" : ""}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.29a.75.75 0 01.02-1.06z" />
            </svg>

            {/* About Dropdown */}
            {aboutOpen && (
              <ul className="absolute top-full right-0 mt-2 w-52 bg-white border rounded shadow-md z-50 text-sm font-medium text-gray-900">
                <div className="absolute -top-2 right-6 w-4 h-4 bg-white border-l border-t rotate-45"></div>
                {aboutOptions.map((item, i) => (
                  <li
                    key={i}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {item}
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
