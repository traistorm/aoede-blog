import Image from "next/image";
import Container from "./container";
import {useTheme} from "next-themes";
import React, {useEffect, useState} from "react";
import cx from "clsx";
import {useTranslation} from "next-i18next";
import Link from "next/link";
import {useRouter} from "next/router";
import {Tooltip} from "react-tooltip";

export default function Footer(props) {
    const router = useRouter();
    const { t: tTranslation, i18n } = useTranslation();
    const { theme, setTheme } = useTheme();

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);
    if (!mounted) return null;

    const changeLanguage = (newLang: string) => {
        const { pathname, query } = router;

        // Thay đổi ngôn ngữ bằng i18n và không thay đổi vị trí scroll
        router.push({
            pathname,
            query,
        }, undefined, { locale: newLang, scroll: false });
    };

  return (
      <Container className="flex justify-between items-center mt-10 border-t border-gray-100 dark:border-gray-800">
          <div className="flex space-x-3 flex-1 justify-start items-center">
              <Link href="https://github.com/traistorm" target="_blank" className="bi bi-github text-xl lg:text-2xl cursor-pointer transform transition duration-300 hover:scale-125"></Link>
              <Link href="https://www.youtube.com/@ageofempiresn00b" target="_blank" className="bi bi-youtube text-xl lg:text-2xl cursor-pointer transform transition duration-300 hover:scale-125"></Link>
              <Link href="https://discord.gg/gDURTXUW84" target="_blank" className="bi bi-discord text-xl lg:text-2xl cursor-pointer transform transition duration-300 hover:scale-125"></Link>
          </div>
          <Link href="/" className="text-center items-center text-base lg:text-xl font-bold jacques-francois-shadow-regular-font flex-1">
              AOE DE DM
          </Link>
          <div className="flex flex-1 justify-end text-right items-center">
              <div
                  data-tooltip-id={`tooltip-download`}
                  data-tooltip-content={tTranslation('assets.downloadAssets')}
                  className="font-bold">
                  <Link href="/assets" className="hidden md:inline">
                      Download Assets
                  </Link>
                  <Link href="/assets" className="md:hidden">Assets</Link>
              </div>
              <Tooltip className="z-50" id={`tooltip-download`}/>
              <div className="mr-2 ml-2">
                  {i18n.language === 'en' ? (
                      <button
                          data-tooltip-id={`tooltip-switch-language`}
                          data-tooltip-content={tTranslation('language.changeLanguageBtn')}
                          className={cx(
                              "flex justify-items-start items-center text-base lg:space-x-1 text-gray-700 hover:text-blue-500 focus:text-blue-500 dark:text-gray-300",
                          )}
                          onClick={() => changeLanguage('vi')}
                      >
                          <Image src="/images/flags/uk.svg" alt="UK Flag" width={24} height={24}/>
                          <div>EN</div>
                      </button>
                  ) : (
                      <button
                          data-tooltip-id={`tooltip-switch-language`}
                          data-tooltip-content={tTranslation('language.changeLanguageBtn')}
                          className={cx(
                              "flex items-center space-x-1 text-base lg:space-x-1 text-gray-700 hover:text-blue-500 focus:text-blue-500 dark:text-gray-300",
                          )}
                          onClick={() => changeLanguage('en')}
                      >
                          <Image src="/images/flags/vn.svg" alt="VN Flag" width={24} height={24} />
                          <div>VI</div>
                      </button>
                  )}
              </div>
              <Tooltip className="z-50" id={`tooltip-switch-language`}/>
              {/* Nếu theme là light thì hiển thị mặt trời, ngược lại hiển thị mặt trăng */}
              <div
                  data-tooltip-id={`tooltip-switch-theme`}
                  data-tooltip-content={tTranslation('theme.changeThemeBtn')}
              >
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
              <Tooltip className="z-50" id={`tooltip-switch-theme`}/>

          </div>
      </Container>
  );
}
