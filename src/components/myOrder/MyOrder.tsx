/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Table, Select, Space, Input, Tooltip, Grid } from "antd";
import {  FileTextOutlined, MailOutlined, SwapRightOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { useRouter } from "next/navigation";
import DownloadOrderButton from "./DownloadOrderButton";


const { Option } = Select;
const { useBreakpoint } = Grid;

export interface DataType {
  key: string;
  orderDate: string;
  orderId: string;
  poReference: string;
  requestor: string;
  status: string;
  orderTotal: string;
  currency: string;
  location: string;
}

const data: DataType[] = [
  { key: "1", orderDate: "24 April, 2025", orderId: "PC/RE/IJ915011/2506", poReference: "P18473", requestor: "Alice Smith", status: "Processing", orderTotal: "731.78", currency: "EUR", location: "UK Mainland" },
  { key: "2", orderDate: "25 April, 2025", orderId: "PC/RE/IJ915011/2507", poReference: "P18474", requestor: "Bob Johnson", status: "Confirmed", orderTotal: "815.00", currency: "EUR", location: "Collection" },
  { key: "3", orderDate: "26 April, 2025", orderId: "PC/RE/IJ915011/2508", poReference: "P18475", requestor: "Charlie Lee", status: "Completed", orderTotal: "920.50", currency: "EUR", location: "As Agreed" },
  { key: "4", orderDate: "27 April, 2025", orderId: "PC/RE/IJ915011/2509", poReference: "P18476", requestor: "Diana King", status: "Cancelled", orderTotal: "650.00", currency: "EUR", location: "UK Mainland" },
  { key: "5", orderDate: "28 April, 2025", orderId: "PC/RE/IJ915011/2510", poReference: "P18477", requestor: "Edward Brown", status: "Processing", orderTotal: "540.00", currency: "GBP", location: "Collection" },
  { key: "6", orderDate: "29 April, 2025", orderId: "PC/RE/IJ915011/2511", poReference: "P18478", requestor: "Fiona White", status: "Confirmed", orderTotal: "810.20", currency: "EUR", location: "UK Mainland" },
  { key: "7", orderDate: "30 April, 2025", orderId: "PC/RE/IJ915011/2512", poReference: "P18479", requestor: "George Miller", status: "Completed", orderTotal: "990.50", currency: "USD", location: "As Agreed" },
  { key: "8", orderDate: "1 May, 2025", orderId: "PC/RE/IJ915011/2513", poReference: "P18480", requestor: "Hannah Scott", status: "Cancelled", orderTotal: "720.00", currency: "GBP", location: "Collection" },
  { key: "9", orderDate: "2 May, 2025", orderId: "PC/RE/IJ915011/2514", poReference: "P18481", requestor: "Ian Clark", status: "Processing", orderTotal: "655.50", currency: "EUR", location: "UK Mainland" },
  { key: "10", orderDate: "3 May, 2025", orderId: "PC/RE/IJ915011/2515", poReference: "P18482", requestor: "Julia Adams", status: "Confirmed", orderTotal: "840.00", currency: "USD", location: "As Agreed" },
];

export default function MyOrder() {
  const [poFilter, setPoFilter] = useState<string | undefined>(undefined);
  const [requestorFilter, setRequestorFilter] = useState<string | undefined>(undefined);
  const [searchOrderId, setSearchOrderId] = useState("");
  const [searchOrderDate, setSearchOrderDate] = useState("");
  const screens = useBreakpoint();
  const router = useRouter();

  const filteredData = data.filter(item => {
    const poMatch = poFilter ? item.poReference === poFilter : true;
    const requestorMatch = requestorFilter ? item.requestor === requestorFilter : true;
    const orderIdMatch = item.orderId.toLowerCase().includes(searchOrderId.toLowerCase());
    const orderDateMatch = item.orderDate.toLowerCase().includes(searchOrderDate.toLowerCase());
    return poMatch && requestorMatch && orderIdMatch && orderDateMatch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Processing": return "#f59e0b";
      case "Confirmed": return "#3b82f6";
      case "Completed": return "#10b981";
      case "Cancelled": return "#ef4444";
      default: return "#6b7280";
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case "Processing": return "#fef3c7";
      case "Confirmed": return "#dbeafe";
      case "Completed": return "#d1fae5";
      case "Cancelled": return "#fee2e2";
      default: return "#f3f4f6";
    }
  };

  const columns: ColumnsType<DataType> = [
    { title: "Order Date", dataIndex: "orderDate", key: "orderDate", render: text => <span className="text-[15px] text-black font-roboto">{text}</span> },
    { title: "Order ID", dataIndex: "orderId", key: "orderId", render: (text, record) => (
      <a className="text-[#00698C] text-[14px] font-roboto hover:underline cursor-pointer" onClick={() => router.push(`/orderDetails/${record.key}`)}>
        {text}
      </a>
    )},
    { title: "Your PO Reference", dataIndex: "poReference", key: "poReference", render: text => <span className="text-[15px] text-[#E96600] font-roboto">{text}</span> },
    { title: "Requestor", dataIndex: "requestor", key: "requestor", render: text => <span className="text-[16px] text-gray-700 font-medium font-roboto">{text}</span> },
    { title: "Order Status", dataIndex: "status", key: "status", render: status => (
      <span className={`text-[15px] px-3 py-1 rounded-full font-roboto`} style={{ backgroundColor: getStatusBgColor(status), color: getStatusColor(status) }}>
        {status}
      </span>
    )},
    { title: "Order Total", dataIndex: "orderTotal", key: "orderTotal", render: text => <span className="text-[15px] text-black font-roboto">{text}</span> },
    { title: "Currency", dataIndex: "currency", key: "currency", render: text => <span className="text-[15px] text-black font-roboto">{text}</span> },
    { title: "Delivery Location", dataIndex: "location", key: "location", render: text => <span className="text-[15px] text-black font-roboto">{text}</span> },
    { title: "Actions", key: "actions", render: (_, record) => (
      <Space size={16}>
        <Tooltip title="Download Order Confirmation">
          <DownloadOrderButton record={record} />
        </Tooltip>
        <Tooltip title="View Order Details">
          <FileTextOutlined className="text-blue-500 hover:text-blue-700 text-2xl cursor-pointer" onClick={() => router.push(`/orderDetails/${record.key}`)} />
        </Tooltip>
        <Tooltip title="Contact us regarding Order">
          <MailOutlined className="text-red-500 hover:text-red-700 text-2xl cursor-pointer" onClick={() => window.location.href = "mailto:mme@gmail.com"} />
        </Tooltip>
        <Tooltip title="Reorder">
          <SwapRightOutlined className="text-green-500 hover:text-green-700 text-2xl cursor-pointer" />
        </Tooltip>
      </Space>
    )},
  ];

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="text-center font-roboto p-8">
        <h1 className="text-[32px] font-bold text-[#222934] mt-10 lg:mt-0">Order History</h1>
        <p className="text-[16px] text-gray-800">
          Track your orders here, view detailed information about past purchases and reorder items when needed
        </p>
      </div>

      {/* Search & Filter Section */}
      <div className="bg-[#222934] max-w-7xl mx-auto rounded-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <div className="flex flex-col">
            <label className="text-white mb-2 text-left">PO Reference</label>
            <Select value={poFilter} onChange={setPoFilter} className="w-64" size="large" allowClear placeholder="All PO References">
              {data.map(d => <Option key={d.key} value={d.poReference}>{d.poReference}</Option>)}
            </Select>
          </div>

          <div className="flex flex-col">
            <label className="text-white mb-2 text-left">Requestor</label>
            <Select value={requestorFilter} onChange={setRequestorFilter} className="w-64" size="large" allowClear placeholder="All Requestors">
              {data.map(d => <Option key={d.key} value={d.requestor}>{d.requestor}</Option>)}
            </Select>
          </div>

          <div className="flex flex-col">
            <label className="text-white mb-2 text-left">Order ID</label>
            <Input placeholder="Search Order ID" value={searchOrderId} onChange={e => setSearchOrderId(e.target.value)} className="w-64" size="large" />
          </div>

          <div className="flex flex-col">
            <label className="text-white mb-2 text-left">Order Date</label>
            <Input placeholder="Search Order Date" value={searchOrderDate} onChange={e => setSearchOrderDate(e.target.value)} className="w-64" size="large" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }} className="!max-w-[90vw] bg-white rounded-lg shadow-sm overflow-hidden font-roboto">
        <Table
          columns={columns}
          dataSource={filteredData}
          pagination={{ pageSize: 10 }}
          scroll={{ x: screens.md ? 1200 : 800 }}
          size="middle"
          rowClassName={(record, index) => index % 2 === 0 ? "bg-white" : "bg-gray-50"}
          className="custom-order-table"
        />
      </div>

      <style jsx global>{`
        .custom-order-table .ant-table-thead > tr > th {
          background-color: #222934 !important;
          color: white !important;
          font-weight: 500 !important;
          font-size: 16px !important;
          padding: 16px 12px !important;
          border: none !important;
          text-align: left !important;
          font-family: "Roboto", sans-serif !important;
        }

        .custom-order-table .ant-table-tbody > tr > td {
          padding: 16px 12px !important;
          font-size: 14px !important;
          border-bottom: 1px solid #e2e8f0 !important;
          vertical-align: middle !important;
          background-color: white !important;
        }

        .custom-order-table .ant-table-tbody > tr:nth-child(even) > td {
          background-color: #f1f5f9 !important;
        }

        .custom-order-table .ant-table-tbody > tr:hover > td {
          background-color: #e2e8f0 !important;
        }

        .ant-select-selector {
          background-color: white !important;
          border: 1px solid #d1d5db !important;
        }

        .ant-input {
          background-color: white !important;
        }
      `}</style>
    </div>
  );
}
