"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import image1 from "@/assets/home/image.png";
import { useState } from "react";
import { logo1, logo2, logo3, logo4, logo5 } from "@/assets";
import Container from "../shared/Container";
import PdfDownloadButton from "./ProductPrice";

interface Brand {
  id: number;
  name: string;
  logo: string | StaticImageData;
  availabilityDate: string;
  pdfUrl?: string;
}

const brandsData: Brand[] = [
  { id: 1, name: "ABB", logo: image1, availabilityDate: "Valid until - 23 April, 2023", pdfUrl: "/public/fdfs/Product_Price_List.pdf" },
  { id: 2, name: "AECO", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/aeco.pdf" },
  { id: 3, name: "Aventics", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/aventics.pdf" },
  { id: 4, name: "AB", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/ab.pdf" },
  { id: 5, name: "Adhintech", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/adhintech.pdf" },
  { id: 6, name: "Balluff", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/balluff.pdf" },
  { id: 7, name: "Bticino", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/bticino.pdf" },
  { id: 8, name: "B&R", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/b-and-r.pdf" },
  { id: 9, name: "Banner", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/banner.pdf" },
  { id: 10, name: "Baumer", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/baumer.pdf" },
  { id: 11, name: "Beckhoff", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/beckhoff.pdf" },
  { id: 12, name: "Belden", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/belden.pdf" },
  { id: 13, name: "Bernstein", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/bernstein.pdf" },
  { id: 14, name: "Bonfiglioli", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/bonfiglioli.pdf" },
  { id: 15, name: "Bosch Rexroth", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/bosch-rexroth.pdf" },
  { id: 16, name: "Brady", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/brady.pdf" },
  { id: 17, name: "Carlo Gavazzi", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/carlo-gavazzi.pdf" },
  { id: 18, name: "Cognex", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/cognex.pdf" },
  { id: 19, name: "Contrinex", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/contrinex.pdf" },
  { id: 20, name: "Danfoss", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/danfoss.pdf" },
  { id: 21, name: "Datalogic", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/datalogic.pdf" },
  { id: 22, name: "Delta", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/delta.pdf" },
  { id: 23, name: "Deutschmann", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/deutschmann.pdf" },
  { id: 24, name: "Eaton", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/eaton.pdf" },
  { id: 25, name: "Endress+Hauser", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/endress-hauser.pdf" },
  { id: 26, name: "Euchner", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/euchner.pdf" },
  { id: 27, name: "Festo", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/festo.pdf" },
  { id: 28, name: "Finder", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/finder.pdf" },
  { id: 29, name: "Fluke", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/fluke.pdf" },
  { id: 30, name: "HARTING", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/harting.pdf" },
  { id: 31, name: "Honeywell", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/honeywell.pdf" },
  { id: 32, name: "IDEC", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/idec.pdf" },
  { id: 33, name: "ifm", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/ifm.pdf" },
  { id: 34, name: "igus", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/igus.pdf" },
  { id: 35, name: "Keyence", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/keyence.pdf" },
  { id: 36, name: "KUKA", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/kuka.pdf" },
  { id: 37, name: "Legrand", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/legrand.pdf" },
  { id: 38, name: "Lenze", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/lenze.pdf" },
  { id: 39, name: "Leuze", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/leuze.pdf" },
  { id: 40, name: "Loctite", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/loctite.pdf" },
  { id: 41, name: "Mitsubishi Electric", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/mitsubishi-electric.pdf" },
  { id: 42, name: "Moeller (Eaton)", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/moeller.pdf" },
  { id: 43, name: "Molex", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/molex.pdf" },
  { id: 44, name: "Moxa", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/moxa.pdf" },
  { id: 45, name: "Omron", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/omron.pdf" },
  { id: 46, name: "Oriental Motor", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/oriental-motor.pdf" },
  { id: 47, name: "Optris", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/optris.pdf" },
  { id: 48, name: "Pepperl+Fuchs", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/pepperl-fuchs.pdf" },
  { id: 49, name: "Phoenix Contact", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/phoenix-contact.pdf" },
  { id: 50, name: "Pilz", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/pilz.pdf" },
  { id: 51, name: "Rittal", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/rittal.pdf" },
  { id: 52, name: "Rockwell Automation", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/rockwell-automation.pdf" },
  { id: 53, name: "SICK", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/sick.pdf" },
  { id: 54, name: "Schneider Electric", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/schneider-electric.pdf" },
  { id: 55, name: "SEW-Eurodrive", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/sew-eurodrive.pdf" },
  { id: 56, name: "Siemens", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/siemens.pdf" },
  { id: 57, name: "SKF", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/skf.pdf" },
  { id: 58, name: "SMC", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/smc.pdf" },
  { id: 59, name: "Turck", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/turck.pdf" },
  { id: 60, name: "Telemecanique", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/telemecanique.pdf" },
  { id: 61, name: "WAGO", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/wago.pdf" },
  { id: 62, name: "Weidmüller", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/weidmuller.pdf" },
  { id: 63, name: "Wenglor", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/wenglor.pdf" },
  { id: 64, name: "Yaskawa", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/yaskawa.pdf" },
  { id: 65, name: "Yokogawa", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/yokogawa.pdf" },
  { id: 66, name: "Zebra", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/zebra.pdf" },
  { id: 67, name: "Zyxel", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/zyxel.pdf" },
  { id: 68, name: "Harting Industrial", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/harting-industrial.pdf" },
  { id: 69, name: "Banner Engineering", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/banner-engineering.pdf" },
  { id: 70, name: "AUER Signal", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/auer-signal.pdf" },
  { id: 71, name: "HMS Networks", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/hms-networks.pdf" },
  { id: 72, name: "Turck Banner", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/turck-banner.pdf" },
  { id: 73, name: "Bender", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/bender.pdf" },
  { id: 74, name: "Kobold", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/kobold.pdf" },
  { id: 75, name: "Vipa (Siemens)", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/vipa.pdf" },
  { id: 76, name: "Nidec", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/nidec.pdf" },
  { id: 77, name: "Tolomatic", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/price-lists/tolomatic.pdf" },
];


export default function BrandsPage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <Container>
      <div className="px-4 py-11 font-roboto mt-10 lg:mt-0">
        {/* Title */}
        <div className="text-center mb-6 font-roboto">
          <h1 className="text-[32px] font-bold text-[#222934]">
            Our <span className="text-[#BA3437]">Brands</span>
          </h1>
          <p className="text-[16px] text-gray-800 mt-2">
            Available Brands - {brandsData.length}
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-11 gap-4">
          {brandsData.map((brand) => (
            <div
              key={brand.id}
              className="relative bg-white rounded-lg border border-gray-300 p-3 flex flex-col items-center transition-all duration-200 hover:shadow-lg"
              onMouseEnter={() => setHoveredCard(brand.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Logo */}
              <div className="relative w-[100px] h-[80px] flex items-center justify-center">
                <Image
                  src={brand.logo}
                  alt={`${brand.name} Logo`}
                  width={80}
                  height={80}
                  className="object-contain"
                />
                {/* Hover Info */}
                {hoveredCard === brand.id && (
                  <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center text-white text-center px-2 transition-opacity duration-200">
                    <p className="font-semibold">{brand.name}</p>
                    <p className="text-xs">{brand.availabilityDate}</p>
                  </div>
                )}
              </div>

              {/* Price List Button */}
              <div className="mt-3">
                <PdfDownloadButton
                  label="Price List"
                  pdfUrl={brand.pdfUrl}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
