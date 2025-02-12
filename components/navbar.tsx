import {Fragment, useEffect, useState} from "react";
import { Menu, Transition, Disclosure } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";
import cx from "clsx";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import Container from "./container";
import {useSelector} from "react-redux";
import {useRouter} from "next/router";
import {useTranslation} from "react-i18next";
import ChangePasswordPopup from "./change-password/change-password-popup";
import {changePasswordUser} from "../api/user.api";
import {NavbarModel, RootState} from "../model/model";
import NotificationInfo from "./blogs/notification-info"

export default function Navbar({isSnowEnable, handleSnow, setAlertDataFunction, handleErrorFunction}) {
  const { t: tTranslation, i18n } = useTranslation();
  const { t: tSuccess } = useTranslation('success');
  const user = useSelector((state: RootState) => state.user);
  const router = useRouter()
  const [isPopupChangePasswordOpen, setIsPopupChangePasswordOpen] = useState(false);

  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true); // Đặt `isHydrated` thành true sau khi component render trên client
  }, []);

  if (!isHydrated) {
    return null; // Hoặc có thể trả về một loading spinner
  }

  const leftMenu: NavbarModel[] = [
    {
      label: tTranslation('blog.navbar.home'),
      href: "/",
    },
    {
      label: tTranslation('blog.navbar.article'),
      href: "/article"
    },
    {
      label: tTranslation('blog.navbar.twitch'),
      href: "/twitch"
    }
  ];

  const rightMenu: NavbarModel[] = [
    {
      label: tTranslation('blog.navbar.tournament'),
      href: "/tournament"
    },
    user
        ? {
          label: tTranslation("blog.navbar.notification"),
          href: "/notifications",
        }
        : {
          label: tTranslation("blog.navbar.contact"),
          href: "/contact",
        },
    {
      label: tTranslation('blog.navbar.login'),
      href: "/login",
      children: [
        { title: user?.fullName, path: `/author/${user?.username}` },
        { title: tTranslation('blog.navbar.snow'), path: "/" },
        ...(user?.isAdmin ? [{ title: tTranslation('blog.navbar.adminManager'), path: `/admin/admin-manager` }] : []),
        ...(user?.isAdmin ? [{ title: tTranslation('blog.navbar.createPost'), path: `/admin/create-article` }] : []),
        { title: tTranslation('blog.navbar.changePassword'), path: "/" },
        ...(user ? [{ title: tTranslation("blog.navbar.contact"), path: "/contact" }] : []),
        { title: tTranslation('blog.navbar.logout'), path: "/" }
      ],
    }
  ];

  const mobileMenu = [...leftMenu, ...rightMenu];

  const logout = () => {
    localStorage.removeItem('token');
    window.location.reload(); // Tải lại trang hiện tại
  }

  const isActiveLink = (item) => {
    if (router.pathname === item.href) {
      return true;
    }
    if (item.children && item.children.length > 0) {
      return item.children.some((child) => router.pathname === child.href);
    }
    return false;
  };
  const changePassword = (changePasswordData, doneChangePassword) => {
    //console.log(changePasswordData);
    //changePasswordUser()
    changePasswordUser(changePasswordData).then((res) => {
      setAlertDataFunction("success", tTranslation("blog.changePasswordPopup.changePasswordSuccess"));
      doneChangePassword();
      setIsPopupChangePasswordOpen(false);
    }, (err) => {
      // setAlertDataFunction("error", tTranslation("blog.changePasswordPopup.changePasswordError"));
      handleErrorFunction(err.response.data);
      doneChangePassword();
    })
  }

  return (
    <Container>
      <ChangePasswordPopup
          isOpen={isPopupChangePasswordOpen}
          setIsOpen={setIsPopupChangePasswordOpen}
          onClose={() => setIsPopupChangePasswordOpen(false)}
          changePasswordUser={changePassword}
      />
      <nav>
        <Disclosure>
          {({ open }) => (
            <>
              <div className="flex flex-wrap justify-between md:flex-nowrap md:gap-10">
                <div className="order-1 hidden w-full flex-col items-center justify-start md:order-none md:flex md:w-auto md:flex-1 md:flex-row md:justify-end">
                  {leftMenu.map((item, index) => (
                    <Fragment key={`${item.label}${index}`}>
                      {item.children && item.children.length > 0 ? (
                        <DropdownMenuCustom
                          menu={item}
                          key={`${item.label}${index}`}
                          items={item.children}
                          user={user}
                          i18n={i18n}
                          logout={logout}
                          translation={tTranslation}
                          isPopupChangePasswordOpen={isPopupChangePasswordOpen}
                          setIsPopupChangePasswordOpen={setIsPopupChangePasswordOpen}
                          isSnowEnable={isSnowEnable}
                          handleSnow={handleSnow}
                          mobile={false}
                        />
                      ) : (
                        <Link
                          href={item.href}
                          key={`${item.label}${index}`}
                          className={`px-5 py-2 text-base font-medium hover:text-blue-500 text-black dark:text-white ${
                              router.pathname === item.href ? "active-link" : ""
                          }`}
                          target={item.external ? "_blank" : ""}
                          rel={item.external ? "noopener" : ""}>
                          {item.label}
                        </Link>
                      )}
                    </Fragment>
                  ))}
                </div>
                <div className="flex w-full items-center justify-between md:w-auto">
                  <Link href="/" className="w-28 dark:hidden">
                    <Image
                        src="https://i.ibb.co/W20Kf00/snake-logo-light.png"
                        alt="Logo"
                        priority={true}
                        width={160}
                        height={80}
                        sizes="(max-width: 640px) 100vw, 200px"
                    />
                  </Link>
                  <Link href="/" className="hidden w-28 dark:block">
                    <Image
                        src="https://i.ibb.co/2gFbx6L/snake-logo-dark.png"
                        alt="Logo"
                        priority={true}
                        width={160}
                        height={80}
                        sizes="(max-width: 640px) 100vw, 200px"
                    />
                  </Link>
                  <Disclosure.Button
                    aria-label="Toggle Menu"
                    className="ml-auto rounded-md px-2 py-1 focus:text-blue-500 focus:outline-none text-black dark:text-white md:hidden ">
                    <svg
                      className="h-6 w-6 fill-current"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24">
                      {open && (
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z"
                        />
                      )}
                      {!open && (
                        <path
                          fillRule="evenodd"
                          d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"
                        />
                      )}
                    </svg>
                  </Disclosure.Button>
                </div>

                <div className="order-2 hidden w-full flex-col items-center justify-start md:order-none md:flex md:w-auto md:flex-1 md:flex-row">
                  {rightMenu.map((item, index) => (
                    <Fragment key={`${item.label}${index}`}>
                      {item.children && item.children.length > 0 ? (
                        <DropdownMenuCustom
                          menu={item}
                          key={`${item.label}${index}`}
                          items={item.children}
                          user={user}
                          i18n={i18n}
                          logout={logout}
                          translation={tTranslation}
                          isPopupChangePasswordOpen={isPopupChangePasswordOpen}
                          setIsPopupChangePasswordOpen={setIsPopupChangePasswordOpen}
                          isSnowEnable={isSnowEnable}
                          handleSnow={handleSnow}
                          mobile={false}
                        />
                      ) : item.label === tTranslation('blog.navbar.notification')? (
                          <>
                            <Link
                                href={item.href}
                                key={`${item.label}${index}`}
                                className={`px-5 py-2 text-base font-medium hover:text-blue-500 text-black dark:text-white ${
                                router.pathname === item.href ? "active-link" : ""
                            }`}>
                              <NotificationInfo />
                            </Link>
                          </>
                          ) : (
                        <Link
                          href={item.href}
                          key={`${item.label}${index}`}
                          className={`px-5 py-2 text-base font-medium hover:text-blue-500 text-black dark:text-white ${
                              router.pathname === item.href ? "active-link" : ""
                          }`}
                          target={item.external ? "_blank" : ""}
                          rel={item.external ? "noopener" : ""}>
                          <span className="whitespace-nowrap"> {item.label}</span>
                          {item.badge && (
                            <span className="ml-2 rounded bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:bg-cyan-200 dark:text-blue-800 ">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      )}
                    </Fragment>
                  ))}
                </div>
              </div>
              <Disclosure.Panel>
                <div className="order-2 -ml-4 mt-4 flex w-full flex-col items-center justify-start md:hidden">
                  {mobileMenu.map((item, index) => (
                    <Fragment key={`${item.label}${index}`}>
                      {item.children && item.children.length > 0 ? (
                        <DropdownMenuCustom
                          menu={item}
                          key={`${item.label}${index}`}
                          items={item.children}
                          mobile={true}
                          user={user}
                          i18n={i18n}
                          logout={logout}
                          translation={tTranslation}
                          isPopupChangePasswordOpen={isPopupChangePasswordOpen}
                          setIsPopupChangePasswordOpen={setIsPopupChangePasswordOpen}
                          isSnowEnable={isSnowEnable}
                          handleSnow={handleSnow}
                        />
                      ) : item.label === 'Login' && user ? (
                          <Link
                              href={item.href}
                              key={`${item.label}${index}`}
                              className={`w-full px-5 py-2 text-base font-medium hover:text-blue-500 text-black dark:text-white ${
                                  isActiveLink(item) ? "mobile-active-link" : ""
                              }`}
                              target={item.external ? "_blank" : ""}
                              rel={item.external ? "noopener" : ""}
                          >
                            {item.label}
                          </Link>
                      ) : item.label === tTranslation('blog.navbar.notification')? (
                          <Link
                              href={item.href}
                              key={`${item.label}${index}`}
                              className={`w-full px-5 py-2 text-base font-medium hover:text-blue-500 text-black dark:text-white ${
                                  isActiveLink(item) ? "mobile-active-link" : ""
                              }`}
                              target={item.external ? "_blank" : ""}
                              rel={item.external ? "noopener" : ""}
                          >
                            <NotificationInfo isMobile={true} />
                          </Link>
                      ) : (
                        <Link
                          href={item.href}
                          key={`${item.label}${index}`}
                          className={`w-full px-5 py-2 text-base font-medium hover:text-blue-500 text-black dark:text-white  
                          ${router.pathname === item.href ? "mobile-active-link" : ""}
                          `}
                          target={item.external ? "_blank" : ""}
                          rel={item.external ? "noopener" : ""}>
                          {item.label}
                        </Link>
                      )}
                    </Fragment>
                  ))}
                </div>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </nav>
    </Container>
  );
}

const DropdownMenuCustom = ({ menu, items, mobile, user, i18n, translation, logout, isPopupChangePasswordOpen, setIsPopupChangePasswordOpen, isSnowEnable, handleSnow }) => {
  return (
      <>
        {
          user? (
              <Menu
                  as="div"
                  className={cx("relative text-left", mobile && "w-full")}>
                {({ open, close }) => (
                    <>
                      {menu.label === translation('blog.navbar.login') && user && !mobile ? (
                          <Menu.Button className="outline-none transition-all focus:outline-none">
                            <div className="px-5 cursor-pointer transform transition duration-300 hover:scale-110">
                              <div className="relative w-9 h-9">
                                <Image
                                    src={user?.avatarUrl ? user.avatarUrl : "/images/avatar-default.png"}
                                    alt="avatar"
                                    className="rounded-full object-cover"
                                    fill
                                />
                              </div>
                            </div>
                          </Menu.Button>
                      ) : (
                          <Menu.Button
                              className={cx(
                                  "text-base flex items-center gap-x-1 rounded-md px-5 py-2 font-medium outline-none transition-all focus:outline-none focus-visible:text-indigo-500 focus-visible:ring-1 dark:focus-visible:bg-gray-800",
                                  open
                                      ? "text-blue-500 hover:text-blue-500"
                                      : "text-black dark:text-white",
                                  mobile ? "w-full px-4 py-2" : "inline-block px-4 py-2"
                              )}
                          >
                            {
                              user? (
                                  <span>Profile</span>
                              ) : (
                                  <span>{menu.label}</span>
                              )
                            }
                            <ChevronDownIcon className="mt-0.5 h-4 w-4" />
                          </Menu.Button>
                      )}
                      <Transition
                          as={Fragment}
                          enter="lg:transition lg:ease-out lg:duration-100"
                          enterFrom="lg:transform lg:opacity-0 lg:scale-95"
                          enterTo="lg:transform lg:opacity-100 lg:scale-100"
                          leave="lg:transition lg:ease-in lg:duration-75"
                          leaveFrom="lg:transform lg:opacity-100 lg:scale-100"
                          leaveTo="lg:transform lg:opacity-0 lg:scale-95">
                        {
                          !mobile? (
                              <Menu.Items
                                  className={cx(
                                      "z-20 origin-top-left rounded-md  focus:outline-none  lg:absolute lg:left-0",
                                      !mobile && "bg-white shadow-lg  dark:bg-gray-800"
                                  )}>
                                <div className={cx(!mobile && "py-3")}>
                                  {items.map((item, index) => {
                                    return (
                                        <div key={`${item.title}${index}`}>
                                          {
                                            item.title === translation('blog.navbar.logout')? (
                                                <Menu.Item as="div">
                                                  {({active}) => (
                                                      <div
                                                          onClick={(e) => {
                                                            logout();
                                                            close();
                                                          }}
                                                          className={cx(
                                                              "flex items-center space-x-2 px-5 py-2 text-base lg:space-x-4 cursor-pointer",
                                                              active
                                                                  ? "text-blue-500"
                                                                  : "hover:text-blue-500 focus:text-blue-500 text-black dark:text-white"
                                                          )}>
                                                        <span className="whitespace-nowrap"> {item.title}</span>
                                                      </div>
                                                  )}
                                                </Menu.Item>
                                            ) : item.title === translation('blog.navbar.changePassword')? (
                                                <>
                                                  <Menu.Item as="div">
                                                    {({active}) => (
                                                        <div
                                                            onClick={(e) => {
                                                              setIsPopupChangePasswordOpen(true);
                                                              close();
                                                            }}
                                                            className={cx(
                                                                "flex items-center space-x-2 px-5 py-2 text-base lg:space-x-4 cursor-pointer",
                                                                active
                                                                    ? "text-blue-500"
                                                                    : "hover:text-blue-500 focus:text-blue-500 text-black dark:text-white"
                                                            )}>
                                                          <span className="whitespace-nowrap">{item.title}</span>
                                                        </div>
                                                    )}
                                                  </Menu.Item>
                                                </>
                                            ) : item.title === translation('blog.navbar.snow')? (
                                                    <>
                                                      <Menu.Item as="div">
                                                        {({active}) => (
                                                            <div onClick={(e) => {
                                                                  handleSnow(!isSnowEnable);
                                                                  close();
                                                                }}
                                                                className={cx(
                                                                    "flex items-center space-x-2 px-5 py-2 text-base lg:space-x-4 cursor-pointer",
                                                                    active
                                                                        ? "text-blue-500"
                                                                        : "hover:text-blue-500 focus:text-blue-500 text-black dark:text-white"
                                                                )}>
                                                              <div className="whitespace-nowrap">Snow</div>
                                                              <i className={cx(
                                                                      "bi bi-snow text-xl transition-opacity duration-300",
                                                                      isSnowEnable ? "text-blue-500" : "text-black dark:text-white opacity-50"
                                                                  )}
                                                              ></i>
                                                            </div>

                                                        )}
                                                      </Menu.Item>
                                                    </>
                                            ) : (
                                                <Menu.Item as="div">
                                                  {({active}) => (
                                                      <Link
                                                          onClick={(e) => {
                                                            close();
                                                          }}
                                                          href={item?.path ? item.path : "#"}
                                                          className={cx(
                                                              "flex items-center space-x-2 px-5 py-2 text-base lg:space-x-4",
                                                              active
                                                                  ? "text-blue-500"
                                                                  : "hover:text-blue-500 focus:text-blue-500 text-black dark:text-white"
                                                          )}>
                                                        <span className="whitespace-nowrap"> {item.title}</span>
                                                      </Link>
                                                  )}
                                                </Menu.Item>
                                            )
                                          }
                                        </div>
                                    )
                                  })}
                                </div>
                              </Menu.Items>
                          ) : (
                              <Menu.Items
                                  className={cx(
                                      "ml-3 z-20 origin-top-left rounded-md  focus:outline-none  lg:absolute lg:left-0",
                                      !mobile && "bg-white shadow-lg  dark:bg-gray-800"
                                  )}>
                                <div className={cx(!mobile && "py-3")}>
                                  {items.map((item, index) => {
                                    return (
                                        <>
                                          {item.title === 'switchLanguage'? (
                                              <Menu.Item as="div" key={`${item.title}${index}`}>
                                                {({active}) => {
                                                  return (
                                                      <>
                                                        {i18n.language === 'en' ? (
                                                            <button
                                                                className={cx(
                                                                    "flex justify-items-start items-center px-5 py-2 text-base lg:space-x-1",
                                                                    active
                                                                        ? "text-blue-500"
                                                                        : "hover:text-blue-500 focus:text-blue-500 text-black dark:text-white"
                                                                )}
                                                                onClick={(e) => {
                                                                  const newLang = i18n.language === 'en' ? 'vi' : 'en';
                                                                  i18n.changeLanguage(newLang);
                                                                }}
                                                            >
                                                              <Image src="/images/flags/uk.svg" alt="UK Flag" width={24} height={24} />
                                                              <div>EN</div>
                                                            </button>
                                                        ) : (
                                                            // Nếu ngôn ngữ hiện tại là tiếng Việt
                                                            <button
                                                                className={cx(
                                                                    "flex items-center space-x-1 px-5 py-2 text-base lg:space-x-1",
                                                                    active
                                                                        ? "text-blue-500"
                                                                        : "hover:text-blue-500 focus:text-blue-500 text-black dark:text-white"
                                                                )}
                                                                onClick={(e) => {
                                                                  const newLang = i18n.language === 'en' ? 'vi' : 'en';
                                                                  i18n.changeLanguage(newLang);
                                                                }}
                                                            >
                                                              <Image src="/images/flags/vn.svg" alt="VN Flag" width={24} height={24} />
                                                              <div>VI</div>
                                                            </button>
                                                        )}
                                                      </>
                                                  )
                                                }}
                                              </Menu.Item>
                                          ) : item.title === translation('blog.navbar.logout')? (
                                              <Menu.Item as="div" key={`${item.title}${index}`}>
                                                {({active}) => (
                                                    <div
                                                        onClick={(e) => {
                                                          close();
                                                          logout();
                                                        }}
                                                        className={cx(
                                                            "flex items-center space-x-2 px-5 py-2 text-base lg:space-x-4 cursor-pointer",
                                                            active
                                                                ? "text-blue-500"
                                                                : "hover:text-blue-500 focus:text-blue-500 text-black dark:text-white"
                                                        )}>
                                                      <span> {item.title}</span>
                                                    </div>
                                                )}
                                              </Menu.Item>
                                          ) : item.title === translation('blog.navbar.snow')? (
                                              <>
                                                <Menu.Item as="div">
                                                  {({active}) => (
                                                      <div onClick={(e) => {
                                                        handleSnow(!isSnowEnable);
                                                        close();
                                                      }}
                                                           className={cx(
                                                               "flex items-center space-x-2 px-5 py-2 text-base lg:space-x-4 cursor-pointer",
                                                               active
                                                                   ? "text-blue-500"
                                                                   : "hover:text-blue-500 focus:text-blue-500 text-black dark:text-white"
                                                           )}>
                                                        <div className="whitespace-nowrap">Snow</div>
                                                        <i className={cx(
                                                            "bi bi-snow text-xl transition-opacity duration-300",
                                                            isSnowEnable ? "text-blue-500" : "text-black dark:text-white opacity-50"
                                                        )}
                                                        ></i>
                                                      </div>

                                                  )}
                                                </Menu.Item>
                                              </>
                                          ) : (
                                              <Menu.Item as="div" key={`${item.title}${index}`}>
                                                {({active}) => (
                                                    <Link
                                                        onClick={(e) => {
                                                          close();
                                                        }}
                                                        href={item?.path ? item.path : "#"}
                                                        className={cx(
                                                            "flex items-center space-x-2 px-5 py-2 text-base lg:space-x-4",
                                                            active
                                                                ? "text-blue-500"
                                                                : "hover:text-blue-500 focus:text-blue-500 text-black dark:text-white"
                                                        )}>
                                                      <span> {item.title}</span>
                                                    </Link>
                                                )}
                                              </Menu.Item>
                                          )}
                                        </>
                                    )
                                  })}
                                </div>
                              </Menu.Items>
                          )
                        }
                      </Transition>
                    </>
                )}
              </Menu>
          ) : (
              <Link
                  href={menu.href}
                  className="w-full px-5 py-2 text-base font-medium hover:text-blue-500 text-black dark:text-white"
                  target={menu.external ? "_blank" : ""}
                  rel={menu.external ? "noopener" : ""}>
                {menu.label}
              </Link>
          )
        }
      </>
  );
};
