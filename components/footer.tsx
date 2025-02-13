import Image from "next/image";
import Container from "./container";
import {useTheme} from "next-themes";
import {useEffect, useState} from "react";
import cx from "clsx";
import {Menu} from "@headlessui/react";
import {useTranslation} from "react-i18next";
import Link from "next/link";

export default function Footer(props) {
    const { t: tTranslation, i18n } = useTranslation();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Nếu component chưa mount, không hiển thị select
    if (!mounted) return null;
  return (
      <Container className="flex justify-between items-center mt-10 border-t border-gray-100 dark:border-gray-800">
          <div className="flex space-x-3 flex-1 justify-start items-center">
              <Link href="https://github.com/traistorm" target="_blank" className="bi bi-github text-xl lg:text-2xl cursor-pointer transform transition duration-300 hover:scale-125"></Link>
              <Link href="https://www.youtube.com/@ageofempiresn00b" target="_blank" className="bi bi-youtube text-xl lg:text-2xl cursor-pointer transform transition duration-300 hover:scale-125"></Link>
              <Link href="https://discord.gg/gDURTXUW84" target="_blank" className="bi bi-discord text-xl lg:text-2xl cursor-pointer transform transition duration-300 hover:scale-125"></Link>
          </div>
          <div className="text-center items-center text-base lg:text-xl font-bold jacques-francois-shadow-regular-font flex-1">
              AOE DE DM
          </div>
          <div className="flex flex-1 justify-end text-right items-center">
              <div className="font-bold">
                  <Link href="/assets" target="_blank" className="hidden md:inline">
                      Download Assets
                  </Link>
                  <Link href="/assets" target="_blank" className="md:hidden">Assets</Link>
              </div>
              <div>
                  {i18n.language === 'en' ? (
                      <button
                          className={cx(
                              "flex justify-items-start items-center p-2 text-base lg:space-x-1 text-gray-700 hover:text-blue-500 focus:text-blue-500 dark:text-gray-300",
                          )}
                          onClick={(e) => {
                              const newLang = i18n.language === 'en' ? 'vi' : 'en';
                              i18n.changeLanguage(newLang);
                          }}
                      >
                          <Image src="/images/flags/uk.svg" alt="UK Flag" width={24} height={24}/>
                          <div>EN</div>
                      </button>
                  ) : (
                      // Nếu ngôn ngữ hiện tại là tiếng Việt
                      <button
                          className={cx(
                              "flex items-center space-x-1 p-2 text-base lg:space-x-1 text-gray-700 hover:text-blue-500 focus:text-blue-500 dark:text-gray-300",
                          )}
                          onClick={(e) => {
                              const newLang = i18n.language === 'en' ? 'vi' : 'en';
                              i18n.changeLanguage(newLang);
                          }}
                      >
                          <Image src="/images/flags/vn.svg" alt="VN Flag" width={24} height={24}/>
                          <div>VI</div>
                      </button>
                  )}
              </div>
              {/* Nếu theme là light thì hiển thị mặt trời, ngược lại hiển thị mặt trăng */}
              <div>
                  {theme === 'light' ? (
                      <svg
                          onClick={() => setTheme('dark')}
                          xmlns="http://www.w3.org/2000/svg"
                          fill="#ff6a00"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="#ff6a00"
                          className="size-6 cursor-pointer sun-icon transform transition duration-300 hover:scale-125"
                      >
                          <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                          />
                      </svg>
                  ) : (
                      <svg
                          onClick={() => setTheme('light')}
                          xmlns="http://www.w3.org/2000/svg"
                          fill="#00bfff"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="#00bfff"
                          className="size-6 cursor-pointer moon-icon transition duration-300 hover:scale-125"
                      >
                          <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                          />
                      </svg>
                  )}
              </div>
          </div>
      </Container>

  );
}
