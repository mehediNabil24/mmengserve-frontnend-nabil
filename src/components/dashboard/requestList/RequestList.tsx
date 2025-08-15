"use client";

import React, { useState } from "react";
import { Input, Table } from "antd";
import type { ColumnsType } from "antd/es/table";

import Link from "next/link";

const { Search } = Input;

interface ReferenceItem {
  key: string;
  referenceId: string;
  email: string;
  productName?: string;
  date?: string;
  customerName?: string;
  currency?: string;
  action?: React.ReactNode;
}

// Sample data
const referenceData: ReferenceItem[] = [
  {
    key: "1",
    referenceId: "PC/RE/II915011/2506",
    email: "contact@techsolutions.com",
    date: "2023-09-01",
    customerName: "John Doe",
    currency: "USD",
   action: <Link href="/dashboard/request/payment-type">
    <span className="text-blue-500 cursor-pointer underline">
      Payment Type
    </span>
    </Link>,
  },
  {
    key: "2",
    referenceId: "PC/RE/II915011/2506",
    email: "info@globalretailers.com",
    productName: "Product Name",
    date: "2023-09-01",
    customerName: "John mia",
    currency: "USD",
    action: <Link href="/dashboard/request/payment-type">
    <span className="text-blue-500 cursor-pointer underline">
      Payment Type
    </span>
    </Link>,

  },
  {
    key: "3",
    referenceId: "PC/RE/II915011/2506",
    email: "support@innovativedesigns.com",
    productName: "Product Name",
    date: "2023-09-01",
    customerName: "John Doe",
    currency: "USD",
    action: <Link href="/dashboard/request/payment-type">
    <span className="text-blue-500 cursor-pointer underline">
      Payment Type
    </span>
    </Link>,
  },
  {
    key: "4",
    referenceId: "PC/RE/II915011/2506",
    email: "sales@ecofriendlyproducts.com",
    productName: "Product Name",
    date: "2023-09-01",
    customerName: "John Doe",
    currency: "USD",
   action: <Link href="/dashboard/request/payment-type">
    <span className="text-blue-500 cursor-pointer underline">
      Payment Type
    </span>
    </Link>,
  },
  {
    key: "5",
    referenceId: "PC/RE/II915011/2506",
    email: "service@luxurygoods.com",
    productName: "Product Name",
    date: "2023-09-01",
    customerName: "John Doe",
    currency: "USD",
   action: <Link href="/dashboard/request/payment-type">
    <span className="text-blue-500 cursor-pointer underline">
      Payment Type
    </span>
    </Link>,
  },
];

// Table columns
const columns: ColumnsType<ReferenceItem> = [
  {
    title: "Reference ID",
    dataIndex: "referenceId",
    key: "referenceId",
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
{
  title: "Date",
  dataIndex: "date",
  key: "date",
  render: (date?: string) => {
    if (!date) return "-";
    const [year, month, day] = date.split("-");
    return `${day}-${month}-${year}`;
  },
},

  {
    title: "Customer Name",
    dataIndex: "customerName",
    key: "customerName",
  },
  {
    title: "Currency",
    dataIndex: "currency",
    key: "currency",
  },
  // {
  //   title: "Action",
  //   dataIndex: "action",
  //   key: "action",
  // },
];

const RequestList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = referenceData.filter((item) =>
    item.referenceId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.email.toLowerCase().includes(searchTerm.toLowerCase())

  );

  return (
    <div className="p-2 rounded-xl">
      <div className="flex justify-between items-center mb-4 gap-2 flex-wrap">
        <Search
          placeholder="Search references"
          allowClear
          onSearch={(value) => setSearchTerm(value)}
          className="max-w-sm w-full"
          size="middle"
        />
        {/* <Button className="border border-gray-300 px-5 py-1 rounded-md">
          Add Reference
        </Button> */}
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

export default RequestList;