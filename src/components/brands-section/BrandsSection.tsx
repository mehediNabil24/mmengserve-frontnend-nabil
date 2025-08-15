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
  { id: 2, name: "AECO", logo: logo3, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/aeco-price-list.pdf" },
  { id: 3, name: "Aventics", logo: logo2, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/aventics-price-list.pdf" },
  { id: 4, name: "AB", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/ab-price-list.pdf" },
  { id: 5, name: "Adhintech", logo: logo4, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/adhintech-price-list.pdf" },
  { id: 6, name: "Balluff", logo: logo5, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/balluff-price-list.pdf" },
  { id: 7, name: "Bticino", logo: logo1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/bticino-price-list.pdf" },
  { id: 8, name: "B&R", logo: image1, availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/br-price-list.pdf" },
  { id: 9, name: "Cargus", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/cargus-price-list.pdf" },
  { id: 10, name: "Chint", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/chint-price-list.pdf" },
  { id: 11, name: "CONTRINEX", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 12, name: "CAMOZZI", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 13, name: "DSV", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 14, name: "DHL", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 15, name: "DATALOGIC", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 16, name: "DOLD", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 17, name: "DPD", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 18, name: "Dehn", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 19, name: "DI-SORIC", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 20, name: "ETI", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 21, name: "EUCHNER", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 22, name: "EAO", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 23, name: "FESTO", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023", pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 24, name: "FoxlineSRL", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023" ,pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 25, name: "FAN", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Valid until - 29 April, 2023" ,pdfUrl: "/path/to/abb-price-list.pdf"  },
];

export default function BrandsPage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <Container>
      <div className="px-4 py-11 font-roboto mt-10 lg:mt-0">
        <div className="text-center mb-6 font-roboto">
  <h1 className="text-[32px] font-bold text-[#222934]">
    Our <span className="text-[#BA3437]">Brands</span>
  </h1>
  <p className="text-gray-500 text-sm mt-2">
    Available Brands - {brandsData.length}
  </p>
</div>


        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-6">
          {brandsData.map((brand) => (
            <div
              key={brand.id}
              className="relative bg-white rounded-xl shadow-md py-4 px-2 overflow-hidden flex flex-col justify-between border border-[#A9A9A9] transition-shadow hover:shadow-lg"
              onMouseEnter={() => setHoveredCard(brand.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="lg:w-[208px] md:h-[60px] flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center justify-end overflow-hidden rounded">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} Logo`}
                    width={100}
                    height={80}
                  />
                </div>

                <div className="w-full flex flex-col items-center justify-center">
                  <span className="text-xs text-gray-500">
                    {brand.availabilityDate}
                  </span>
                  <div className="mt-2">
                    <PdfDownloadButton
                      label={
                        hoveredCard === brand.id
                          ? `${brand.name} Price List`
                          : "Price List"
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
