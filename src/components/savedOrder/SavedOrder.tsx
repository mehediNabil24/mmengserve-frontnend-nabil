"use client";

import { useState } from "react";
import { Table, Select, Button, Space, Grid, Input, Tooltip } from "antd";
import { SearchOutlined, EditOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import EditInfoModal from "./EditModal";
import DownloadButton from "./DownloadButton";
import PrintButton from "./PrintButton";

const { Option } = Select;
const { useBreakpoint } = Grid;

export interface DataType {
  key: string;
  ourQuoteReference: string;
  customerReference: string;
  requestorName: string;
  requestorEmail: string;
  quoteTotal: string;
  date: string;
  currency: string;
  status: "Valid" | "Expired" | "Purchased";
}

const data: DataType[] = Array.from({ length: 10 }, (_, i) => ({
  key: `${i + 1}`,
  ourQuoteReference: "PC/RE/JI915011/2506",
  customerReference: `P1847${i}`,
  requestorName: `Seam ${i + 1}`,
  requestorEmail: `seam${i + 1}@foxline.ro`,
  quoteTotal: `${(700 + i * 10).toFixed(2)} EUR`,
  date: dayjs().subtract(i, "day").format("DD/MM/YYYY"),
  currency: "EUR",
  status: i % 3 === 0 ? "Valid" : i % 3 === 1 ? "Expired" : "Purchased",
}));

export default function SavedOrder() {
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [requestorFilter, setRequestorFilter] = useState<string | null>(null);
  const [customerSearch, setCustomerSearch] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<DataType | null>(null);
  const screens = useBreakpoint();

  const showModal = (record: DataType) => {
    setSelectedRecord(record);
    setIsModalVisible(true);
  };

  const handleCancel = () => setIsModalVisible(false);

  const filteredData = data.filter(item => {
    const statusMatch = statusFilter ? item.status === statusFilter : true;
    const requestorMatch = requestorFilter ? item.requestorName === requestorFilter : true;
    const customerMatch = item.customerReference.toLowerCase().includes(customerSearch.toLowerCase());
    return statusMatch && requestorMatch && customerMatch;
  });

  const columns: ColumnsType<DataType> = [
    { title: "Date", dataIndex: "date", key: "date", render: text => <span className="text-[15px] text-black font-roboto">{text}</span> },
    { title: "Our Quote Reference", dataIndex: "ourQuoteReference", key: "ourQuoteReference", render: text => <span className="text-[14px] text-[#00698C] font-roboto">{text}</span> },
    { title: "Customer Reference", dataIndex: "customerReference", key: "customerReference", render: text => <span className="text-[15px] text-[#E96600] font-roboto">{text}</span> },
    { title: "Requestor", dataIndex: "requestor", key: "requestor", render: (_, record) => (
      <div className="text-[16px]">
        <div className="font-medium text-gray-700 font-roboto">{record.requestorName}</div>
        <div className="text-gray-600 font-roboto">{record.requestorEmail}</div>
      </div>
    )},
    { title: "Quote Total", dataIndex: "quoteTotal", key: "quoteTotal", render: text => <span className="text-[15px] text-black font-roboto">{text}</span> },
    { title: "Currency", dataIndex: "currency", key: "currency", render: text => <span className="text-[15px] text-black font-roboto">{text}</span> },
    { title: "Quote Status", dataIndex: "status", key: "status", render: status => (
      <span className={`text-[15px] px-3 py-1 rounded-full font-roboto ${
        status === "Valid" ? "bg-green-100 text-green-800" : status === "Expired" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"
      }`}>
        {status}
      </span>
    )},
    { title: "Action", key: "action", render: (_, record) => (
      <Space size={12}>
        <Tooltip title="Edit Quotation">
          <Button type="link" icon={<EditOutlined style={{ fontSize: 20 }} />} onClick={() => showModal(record)} />
        </Tooltip>

        <Tooltip title="Download Quotation">
          <DownloadButton record={record} />
        </Tooltip>

        <Tooltip title="Print Quotation">
          <PrintButton record={record} />
        </Tooltip>

        <Tooltip title="Add to Cart">
          <Button type="link" icon={<ShoppingCartOutlined style={{ fontSize: 20 }} />} />
        </Tooltip>
      </Space>
    )},
  ];

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-8xl mx-auto">
        {/* Header */}
        <div className="text-center lg:mb-8 font-roboto">
          <div className="text-center font-roboto p-8">
            <h1 className="text-[32px] font-bold text-[#222934] mt-10 lg:mt-0 font-roboto">
              Saved Quotes
            </h1>
            <p className="text-[16px] text-gray-800 font-roboto">
              Manage your saved quotations and convert them to orders when ready.
            </p>
          </div>

          {/* Search Section */}
          <div className="bg-[#222934] max-w-7xl mx-auto rounded-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <div className="flex flex-col">
                <label className="text-white mb-2 text-left">Quote Status</label>
                <Select value={statusFilter} onChange={setStatusFilter} className="w-32" size="large" placeholder="All Status" allowClear>
                  <Option value="Valid">Valid</Option>
                  <Option value="Expired">Expired</Option>
                  <Option value="Purchased">Purchased</Option>
                </Select>
              </div>

              <div className="flex flex-col">
                <label className="text-white mb-2 text-left">Requestor</label>
                <Select value={requestorFilter} onChange={setRequestorFilter} className="w-64" size="large" allowClear placeholder="All Requestors">
                  {data.map(d => <Option key={d.key} value={d.requestorName}>{d.requestorName}</Option>)}
                </Select>
              </div>

              <div className="flex flex-col">
                <label className="text-white mb-2 text-left">Customer Reference</label>
                <Input placeholder="Search Customer Reference" value={customerSearch} onChange={e => setCustomerSearch(e.target.value)} className="w-64" size="large" />
              </div>

              <div className="flex flex-col justify-end">
                <Button type="primary" className="bg-yellow-500 border-yellow-500 hover:bg-yellow-600 hover:border-yellow-600 h-10 px-6 rounded-md mt-6 flex items-center" icon={<SearchOutlined />}>
                  Filter
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto" }} className="!max-w-[85vw] bg-white rounded-lg shadow-sm overflow-hidden font-roboto">
          <Table
            columns={columns}
            dataSource={filteredData}
            pagination={{ current: 1, pageSize: 10, total: filteredData.length, showSizeChanger: false }}
            scroll={{ x: screens.md ? 1200 : 800 }}
            className="custom-saved-order-table"
            size="middle"
          />
        </div>
      </div>

      {/* Edit Modal */}
      {selectedRecord && (
        <EditInfoModal
          visible={isModalVisible}
          onCancel={handleCancel}
          onSubmit={(values) => {
            console.log("Submitted values:", values);
            setIsModalVisible(false);
          }}
          initialValues={{
            ourQuoteReference: selectedRecord.ourQuoteReference,
            customerReference: selectedRecord.customerReference,
            requestor: selectedRecord.requestorName,
            currency: selectedRecord.currency,
          }}
        />
      )}

      <style jsx global>{`
        .custom-saved-order-table .ant-table-thead > tr > th {
          background-color: #222934 !important;
          color: white !important;
          font-weight: 400 !important;
          font-size: 16px !important;
          padding: 16px 12px !important;
          border: none !important;
          text-align: left !important;
          font-family: "Roboto", sans-serif !important;
        }

        .custom-saved-order-table .ant-table-tbody > tr > td {
          padding: 16px 12px !important;
          font-size: 16px !important;
          border-bottom: 1px solid #e2e8f0 !important;
          vertical-align: middle !important;
          background-color: white !important;
        }

        .custom-saved-order-table .ant-table-tbody > tr:nth-child(even) > td {
          background-color: #f1f5f9 !important;
        }

        .custom-saved-order-table .ant-table-tbody > tr:hover > td {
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
