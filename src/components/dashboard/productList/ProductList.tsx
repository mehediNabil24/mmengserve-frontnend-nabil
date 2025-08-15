"use client";

import React, { useState } from "react";
import { Input, Table, Select } from "antd";
import type { ColumnsType } from "antd/es/table";
import "../../shared/layout/custom-Sidebar.css";
import img1 from '../../../assets/home/image.png';

const { Search } = Input;
const { Option } = Select;

import type { StaticImageData } from "next/image";
import Image from "next/image";

interface Product {
  key: string;
  logo: string | StaticImageData;
  brandName: string;
  name: string;
  price: string;
  supplier: string;
  leadTime: string;
}

// Sample data
const productData: Product[] = [
  { key: "1", logo: img1, brandName: "Sick", name: "Eco-Friendly Bamboo Toothbrushes", price: "$4.99", supplier: "Supplier A", leadTime: "3-5 days" },
  { key: "2", logo: img1, brandName: "Sick", name: "Organic Cotton T-shirts", price: "$19.99", supplier: "Supplier B", leadTime: "5-7 days" },
  { key: "3", logo: img1, brandName: "Sick", name: "Recycled Paper Notebooks", price: "$2.49", supplier: "Supplier C", leadTime: "2-4 days" },
  { key: "4", logo: img1, brandName: "Sick", name: "Stainless Steel Water Bottles", price: "$9.99", supplier: "Supplier D", leadTime: "4-6 days" },
  { key: "5", logo: img1, brandName: "Sick", name: "Reusable Shopping Bags", price: "$1.99", supplier: "Supplier E", leadTime: "1-3 days" },
];

// Helper function to get unique string values for filter dropdowns
const getUniqueValues = (data: Product[], key: keyof Product) =>
  Array.from(new Set(data.map(item => item[key])))
    .filter((val): val is string => typeof val === "string");

const ProductList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedSupplier, setSelectedSupplier] = useState<string | null>(null);

  // Filter data based on search and selected filters
  const filteredData = productData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand ? item.brandName === selectedBrand : true;
    const matchesSupplier = selectedSupplier ? item.supplier === selectedSupplier : true;
    return matchesSearch && matchesBrand && matchesSupplier;
  });

  const brandOptions = getUniqueValues(productData, "brandName");
  const supplierOptions = getUniqueValues(productData, "supplier");

  const columns: ColumnsType<Product> = [
    {
      title: "Brand Image",
      dataIndex: "logo",
      key: "logo",
      render: (logo: string) => <Image src={logo} alt="logo" width={30} />,
    },
    {
      title: "Brand",
      dataIndex: "brandName",
      key: "brandName",
      filters: brandOptions.map((brand) => ({ text: brand, value: brand })),
      onFilter: (value) => {
        setSelectedBrand(value as string);
        return true;
      },
      filteredValue: selectedBrand ? [selectedBrand] : null,
    },
    {
      title: "Part Number/Product Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "Supplier",
      dataIndex: "supplier",
      key: "supplier",
      filters: supplierOptions.map((supplier) => ({ text: supplier, value: supplier })),
      onFilter: (value) => {
        setSelectedSupplier(value as string);
        return true;
      },
      filteredValue: selectedSupplier ? [selectedSupplier] : null,
    },
    {
      title: "Lead Time",
      dataIndex: "leadTime",
      key: "leadTime",
    },
  ];

  return (
    <div className="p-2 bg-white rounded-xl">
      <div className="flex justify-between items-center mb-4 gap-2 flex-wrap">
        <Search
          placeholder="Search products"
          allowClear
          onSearch={(value) => setSearchTerm(value)}
          className="max-w-sm w-full"
          size="middle"
        />
        <div className="flex gap-2 flex-wrap">
          <Select
            placeholder="Filter for Brand"
            allowClear
            style={{ width: 200 }}
            onChange={(value) => setSelectedBrand(value)}
            value={selectedBrand}
          >
            {brandOptions.map((brand) => (
              <Option key={brand} value={brand}>
                {brand}
              </Option>
            ))}
          </Select>
          <Select
            placeholder="Filter for Supplier"
            allowClear
            style={{ width: 200 }}
            onChange={(value) => setSelectedSupplier(value)}
            value={selectedSupplier}
          >
            {supplierOptions.map((supplier) => (
              <Option key={supplier} value={supplier}>
                {supplier}
              </Option>
            ))}
          </Select>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={filteredData}
        pagination={{
          pageSize: 5,
          showSizeChanger: false,
          itemRender: (_, type, originalElement) => {
            if (type === "prev") return <span className="px-2">&#8592;</span>;
            if (type === "next") return <span className="px-2">&#8594;</span>;
            return originalElement;
          },
        }}
        bordered={false}
        rowClassName={() => "bg-white"}
        className="rounded-xl overflow-hidden custom-table-header"
      />
    </div>
  );
};

export default ProductList;