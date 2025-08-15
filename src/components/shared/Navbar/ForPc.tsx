"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge, Button, Typography } from "antd";
import {
  UserOutlined,
  ShoppingCartOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { SiWhatsapp } from "react-icons/si";
import Image from "next/image";
import logo from "@/assets/logo/Rectangle 57.png";
import union from "@/assets/logo/Union.png"
import Container from "../Container";

import { IoMdMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { useEffect, useState } from "react";

const { Text } = Typography;

const navLinks = [
  { name: "Product Catalogue", href: "/" },
  { name: "Saved Quotes", href: "/saveOrder" },
  { name: "Order History", href: "/myOrder" },
  // { name: "Contact Us", href: "/contactUs" },

  // { name: "My Profile", href: "/myProfile" },
];

export default function ForPc() {
  const pathname = usePathname();
const [cartCount, setCartCount] = useState(0);

  // localStorage theke initial value load koro
  useEffect(() => {
    const storedCount = localStorage.getItem("clickCount");
    setCartCount(storedCount ? parseInt(storedCount, 10) : 0);

    // Listener add koro event er jonno
    const handleCartUpdated = () => {
      const updatedCount = localStorage.getItem("clickCount");
      setCartCount(updatedCount ? parseInt(updatedCount, 10) : 0);
    };

    window.addEventListener("cartUpdated", handleCartUpdated);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdated);
    };
  }, []);

  return (
    <div className="hidden lg:block w-full font-roboto">
      <nav className="w-full">
        {/* Top section - white background inside Container */}
        <Container>
          <div className="bg-white  py-2">
            <div className="flex items-center gap-[170px]  ">
              {/* Logo section */}
              <div className="flex items-center justify-center ">
                <Link href="/" >
                  <Image
                    src={logo}
                    alt="MM Logo"
                    width={300}
                    height={300}
                    className="object-contain align-middle"
                  />
                </Link>
              </div>

              {/* Contact information */}
              <div className="flex items-center space-x-8 text-sm font-roboto">
                {/* <Text className="text-gray-700 text-[20px] font-medium font-roboto">Contact Via:</Text> */}
                <div className="flex items-center space-x-2">
                  <FaPhoneAlt className="text-black  text-2xl" />
                  <a
                    href="tel:+441274288777"
                    className="text-gray-700 text-base hover:text-blue-600 font-medium"
                  >
                    +44 1274 288777
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <IoMdMail className="text-black text-2xl" />
                  <a
                    href="mailto:sales@mmengservices.co.uk"
                    className="text-gray-700 hover:text-blue-600 text-base font-medium"
                  >
                    sales@mmengservices.co.uk
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <SiWhatsapp className="text-green-600 text-2xl" />
                  <a
                    href="https://wa.me/441274288777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 text-base hover:text-green-600 font-medium"
                  >
                    +44 1274 288777
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom section - full width */}
        <div className="bg-[#222934]  py-3">
          <div className="flex items-center justify-between max-w-[1500px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
            {/* MMCONNECT branding and navigation */}
            
              <div className="flex items-center space-x-3">
                <Text className="text-white text-[28px] font-bold tracking-wide font-roboto">
                  MMCONNECT
                </Text>
                <Image
                  className="w-6 h-6"
                  src={union}
                  alt="MM Logo"></Image>
                <span className="text-[#F8F8F8] text-xl   py-1 rounded ">
                  B2B
                </span>
              </div>

              {/* Navigation links */}
<div className="flex items-center space-x-8">
  {navLinks.map((link) => {
    const isActive = pathname === link.href;
    return (
      <Link
        key={link.name}
        href={link.href}
        className={`
          relative text-white text-[19px] font-roboto font-semibold
          ${isActive ? "text-white" : "opacity-80 hover:opacity-100"}
        `}
      >
        {link.name}

        {/* Underline for hover & active */}
        <span
          className={`
            absolute left-0 bottom-[0px] h-[2px] w-full bg-white
            ${isActive ? "block" : "hidden group-hover:block"}
          `}
        />
      </Link>
    );
  })}
</div>



            

            {/* Right side buttons */}
            <div className="flex items-center space-x-4">
              <div className="relative group" role="button" tabIndex={0}>
                <div className="flex flex-col items-center cursor-pointer">
                  <UserOutlined className="text-xl text-white transition-transform group-hover:scale-110" />
                  <div className="text-white text-sm mt-1">My Account</div>
                </div>

                <div
                  className="absolute right-0 mt-3 w-48 bg-white rounded-lg shadow-xl 
               opacity-0 invisible group-hover:opacity-100 group-hover:visible 
               transition-all duration-200 ease-out transform group-hover:translate-y-0 
               -translate-y-1 z-50 border border-gray-100 overflow-hidden"
                >
                  <Link
                    href="/myProfile"
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors duration-150
                 first:pt-3 last:pb-3 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex items-center">
                      <UserOutlined className="mr-2 text-gray-500" />
                      Manage Profile
                    </div>
                  </Link>
                  <button
                    className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors duration-150
                 flex items-center"
                    onClick={() => {/* logout logic */ }}
                    type="button"
                  >
                    <LogoutOutlined className="mr-2 text-gray-500" />
                    Logout
                  </button>
                </div>
              </div>
             <Link href="/add-to-cart/shipping-cart">
      <Badge count={cartCount} offset={[5, 0]}>
        <Button
          icon={<ShoppingCartOutlined className="text-xl" />}
          className="!bg-yellow-400 !text-black hover:!text-[#222934] hover:!bg-white font-medium px-5 h-10 flex font-roboto text-base items-center"
          style={{
            borderRadius: "6px",
            boxShadow: "none",
            border: "none",
          }}
        >
          Cart
        </Button>
      </Badge>
    </Link>

            </div>
          </div>
        </div>
      </nav>
    </div>
     
  );

}
