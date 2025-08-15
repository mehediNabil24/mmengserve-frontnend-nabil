"use client";

import { Row, Col, Typography } from "antd";
import Container from "../Container";
import Image from "next/image";

import { partner } from "@/assets";
import MyGoogleMap from "@/components/map/Map";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const { Title, Text, Link } = Typography;

export default function Footer() {
  return (
    <div className="bg-[linear-gradient(140deg,#222934_22.66%,#232B36_85.02%)] ">
      <Container>
        <footer className="text-white pt-12  font-roboto mb-12">
          <div className="">
            <Row gutter={[32, 32]}>
              {/* Logo and Description Section */}
              <Col xs={24} md={24} lg={8} xl={8}>
                <div className="space-y-6">
                  {/* Logo */}
                  {/* <div className="bg-white rounded-lg px-4 py-3 inline-block">
                    <Image
                      src={logo}
                      alt="MM Logo"
                      width={120} // Adjust as needed
                      height={40} // Adjust as needed
                      className="object-contain"
                    />
                  </div> */}

                  {/* Description paragraphs */}
                  <div className="space-y-4 font-roboto ">
                    {/* <Text className="text-white block leading-relaxed font-roboto text-[16px] font-weight-[300px]">
                      Morem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac
                      ali...
                    </Text> */}

                    <Title
                      level={4}
                      style={{ color: "#FFD83C", fontSize: "24px" }}
                      className="text-white font-roboto  font-semibold leading-[120%] tracking-[0.24px]"
                    >
                      Our Location
                    </Title>
                    {/* map section  */}
                    <MyGoogleMap />
                  </div>
                </div>
              </Col>

              {/* Contact Section */}
              <Col xs={24} sm={8} md={8} lg={5} xl={5}>
                <div className="space-y-4">
                  <Title
                    level={4}
                    style={{ color: "#FFD83C", fontSize: "24px" }}
                    className="text-white font-roboto  font-semibold leading-[120%] tracking-[0.24px]"
                  >
                    Contact
                  </Title>

                  <div className="space-y-3  text-white font-roboto text-lg font-normal leading-[132%] tracking-[0.18px] text-[18px]">
                    <div className="space-y-2 text-[18px]">
                      <Text
                        style={{ color: "#FFD83C" }}
                        className="block font-[400] font-roboto text-[18px]"
                      >
                        Address:
                      </Text>
                      <Text
                        style={{ color: "white" }}
                        className="block  leading-relaxed text-[14px] space-y-3 font-roboto font-[300] text-[#FFF]"
                      >
                        MM Engineering Services Ltd, Unit 32 Bradford Chamber
                        Business Park, New Lane, Bradford, BD4 8BX, United
                        Kingdom
                      </Text>
                    </div>

                    <div>
                      <Text
                        style={{ color: "#FFD83C" }}
                        className="block font-[400] font-roboto text-[18px]"
                      >
                        Email:
                      </Text>
                      <Link
                        href="mailto:paul.dordea@foxline.ro"
                        style={{ color: "white" }}
                        className="block  leading-relaxed text-[14px] space-y-3 font-roboto font-[300] text-[#FFF]"
                      >
                        sales@mmengservices.co.uk,
                      </Link>
                    </div>
                    <div>
                      <Text
                        style={{ color: "#FFD83C" }}
                        className="block font-[400] font-roboto text-[18px]"
                      >
                        Website:
                      </Text>
                      <Link
                        href="www.mmengservices.co.uk "
                        target="_blank"
                        style={{ color: "white" }}
                        className="block    leading-relaxed text-[14px] space-y-3 font-roboto font-[300] text-[#FFF]"
                      >
                        www.mmengservices.co.uk
                      </Link>
                    </div>

                    <div>
                      <Text
                        style={{ color: "#FFD83C" }}
                        className="block font-[400] font-roboto text-[18px]"
                      >
                        Contact:
                      </Text>
                      <Text
                        style={{ color: "white" }}
                        className="flex items-center leading-relaxed text-[14px] font-roboto font-[300] text-[#FFF]"
                      >
                        <FaPhoneAlt className="mr-2" /> +44 1274 288777
                      </Text>

                      <Text
                        style={{ color: "white" }}
                        className="flex items-center leading-relaxed text-[14px] font-roboto font-[300] text-[#FFF]"
                      >
                        <FaWhatsapp className="mr-2 text-green-500" /> +44 1274 288777
                        (WhatsApp)
                      </Text>
                    </div>
                  </div>
                </div>
              </Col>

              {/* Internal Links Section */}
              <Col xs={24} sm={8} md={8} lg={5} xl={5}>
                <div className="space-y-4">
                  <Title
                    level={4}
                    style={{ color: "#FFD83C", fontSize: "24px" }}
                    className="text-white font-roboto  font-semibold leading-[120%] tracking-[0.24px]"
                  >
                    Internal Links
                  </Title>

                  <div className="space-y-2">
                     <Link
                      href="contactUs"
                      style={{ color: "white" }}
                      className="block  leading-relaxed text-[15px]  font-roboto font-[300] text-[#FFF]"
                    >
                      Contact Us
                    </Link>
                     <Link
                      href="/faq"
                      style={{ color: "white" }}
                      className="block  leading-relaxed text-[15px]  font-roboto font-[300] text-[#FFF]"
                    >
                      FAQ/ Help
                    </Link>
                   
                    <Link
                      href="#"
                      style={{ color: "white" }}
                      className="block  leading-relaxed text-[14px]  font-roboto font-[300] text-[#FFF]"
                    >
                      Our Brands
                    </Link>
                     <Link
                      href="/myProfile"
                      style={{ color: "white" }}
                      className="block  leading-relaxed text-[14px]  font-roboto font-[300] text-[#FFF]"
                    >
                      My Account
                    </Link>
                    <Link
                      href="/myOrder"
                      style={{ color: "white" }}
                      className="block  leading-relaxed text-[14px]  font-roboto font-[300] text-[#FFF]"
                    >
                      Order History
                    </Link>
                   
                   
                  </div>
                </div>
              </Col>

              {/* Payment & Transport Section */}
              <Col xs={24} sm={8} md={8} lg={6} xl={6}>
                <div className="space-y-6">
                  {/* Payment Types */}
                  <div>
                    <Title
                      level={4}
                      style={{ color: "#FFD83C", fontSize: "24px" }}
                      className="text-white font-roboto  font-semibold leading-[120%] tracking-[0.24px]"
                    >
                      Shipping Partners
                    </Title>
                    <div className="w-full mt-6 mb-6">
                      <Image
                        src={partner}
                        alt="Payment Type"
                        width={400}
                        height={400}
                        className="!mb-6"
                      />
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
          <div className="flex items-center justify-between mt-8 ">
            <h1 className="text-[16px] font-roboto text-gray-300">
              © 2025 MM Engineering Services. All rights reserved.
            </h1>
            <ul className="flex space-x-4 text-[16px] font-roboto text-gray-300 ">
              <li className="cursor-pointer hover:text-[#FFD83C]">
                Terms & Conditions
              </li>
              <li className="cursor-pointer hover:text-[#FFD83C]">(NDA)</li>
              <li className="cursor-pointer hover:text-[#FFD83C]">
                Privacy & Policy{" "}
              </li>
            </ul>
          </div>
        </footer>
      </Container>
    </div>
  );
}
