/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { Input, Button, Table, Switch, Pagination, Tag } from "antd"
import { SearchOutlined } from "@ant-design/icons"
import { useState } from "react"
import type { ColumnsType } from "antd/es/table"
import AddSupplierModal from "./AddSupplierModal"
import UpdateDetailsModal from "./ModalSupplier"

interface Supplier {
  key: string
  name: string
  email: string
  markupMargin: string
  currency: string
  status: "Active" | "Inactive"
}

export default function SupplierDashboard() {
  const [searchText, setSearchText] = useState("")
  const [supplierApiEnabled, setSupplierApiEnabled] = useState(false)
  const [updateModalVisible, setUpdateModalVisible] = useState(false)
  const [addModalVisible, setAddModalVisible] = useState(false)
  const [currentSupplier, setCurrentSupplier] = useState<Supplier | null>(null)

  const initialSuppliers: Supplier[] = [
    { key: "1", name: "Tech Solutions Inc.", email: "contact@techsolutions.com", markupMargin: "15%", currency: "USD", status: "Active" },
    { key: "2", name: "Global Retailers Ltd.", email: "info@globalretailers.com", markupMargin: "10%", currency: "EUR", status: "Inactive" },
    { key: "3", name: "Innovative Designs Co.", email: "support@innovativedesigns.com", markupMargin: "20%", currency: "GBP", status: "Active" },
    { key: "4", name: "Eco-Friendly Products LLC", email: "sales@ecofriendlyproducts.com", markupMargin: "12%", currency: "CAD", status: "Active" },
    { key: "5", name: "Luxury Goods Corp.", email: "service@luxurygoods.com", markupMargin: "18%", currency: "AUD", status: "Inactive" },
  ]

  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers)

  const handleEditClick = (supplier: Supplier) => {
    setCurrentSupplier(supplier)
    setUpdateModalVisible(true)
  }

  const handleUpdateStatus = (values: { status: string }) => {
    if (currentSupplier) {
      setSuppliers((prev) =>
        prev.map((s) =>
          s.key === currentSupplier.key ? { ...s, status: values.status as "Active" | "Inactive" } : s,
        ),
      )
    }
    setCurrentSupplier(null)
    setUpdateModalVisible(false)
  }

  const handleAddSupplier = (values: any) => {
    const newSupplier: Supplier = {
      key: (suppliers.length + 1).toString(),
      name: values.customerName,
      email: values.email,
      markupMargin: values.markupMargin,
      currency: values.currency,
      status: values.status,
    }
    setSuppliers((prev) => [...prev, newSupplier])
    setAddModalVisible(false)
  }

  const columns: ColumnsType<Supplier> = [
    { title: "Supplier Name", dataIndex: "name", key: "name", align: "left" },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      align: "left",
      render: (text: string) => (
        <a href={`mailto:${text}`} className="text-blue-600 hover:underline">{text}</a>
      ),
    },
    { title: "Currency", dataIndex: "currency", key: "currency", align: "left" },
    {
      title: "Actions",
      key: "actions",
      align: "left",
      render: (_: any, record: Supplier) => (
        <Button
          type="link"
          className="text-blue-600 hover:text-blue-800 p-0 h-auto"
          onClick={() => handleEditClick(record)}
        >
          Edit
        </Button>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      align: "left",
      render: (status: "Active" | "Inactive") => (
        <Tag
          color={status === "Active" ? "green" : "red"}
          className="rounded-full px-3 py-1 text-xs font-medium"
          style={{
            backgroundColor: status === "Active" ? "#dcfce7" : "#fee2e2",
            color: status === "Active" ? "#16a34a" : "#ef4444",
            borderColor: status === "Active" ? "#bbf7d0" : "#fca5a5",
          }}
        >
          {status}
        </Tag>
      ),
    },
  ]

  const filteredSuppliers = suppliers.filter((supplier) =>
    supplier.name.toLowerCase().includes(searchText.toLowerCase()),
  )

  return (
    <div className="p-4 min-h-screen">
      <div className="max-w-8xl mx-auto bg-white rounded-lg p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
          <Input
            placeholder="Search Supplier"
            prefix={<SearchOutlined className="text-gray-400" />}
            className="w-full md:max-w-xs h-10 rounded-lg border-gray-300"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <div className="flex items-center space-x-4">
            <Button
              type="primary"
              className="bg-yellow-400 hover:bg-yellow-500 border-yellow-400 hover:border-yellow-500 text-gray-900 h-10 rounded-lg font-medium px-6"
              onClick={() => setAddModalVisible(true)}
            >
              Add Supplier
            </Button>
            <div className="flex items-center space-x-2">
              <span className="text-gray-700 text-sm font-medium">Supplier API</span>
              <Switch
                checked={supplierApiEnabled}
                onChange={setSupplierApiEnabled}
                className="bg-gray-400 data-[state=checked]:bg-gray-800"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={filteredSuppliers}
          pagination={false}
          className="supplier-table"
          rowClassName="hover:bg-gray-50"
          bordered={false}
          style={{ border: "none" }}
          components={{
            header: {
              wrapper: (props: any) => (
                <thead {...props} className="bg-gray-800 text-white text-sm font-semibold uppercase tracking-wider" />
              ),
            },
            body: {
              row: (props: any) => (
                <tr {...props} className="border-b border-gray-200 last:border-b-0" />
              ),
            },
          }}
        />

        {/* Pagination */}
        <div className="flex justify-end mt-6">
          <Pagination
            defaultCurrent={1}
            total={filteredSuppliers.length}
            pageSize={5}
            showSizeChanger={false}
          />
        </div>
      </div>

      {/* Modals */}
      <UpdateDetailsModal
        visible={updateModalVisible}
        onCancel={() => setUpdateModalVisible(false)}
        onSubmit={handleUpdateStatus}
        initialStatus={currentSupplier?.status}
      />
      <AddSupplierModal
        visible={addModalVisible}
        onCancel={() => setAddModalVisible(false)}
        onSave={handleAddSupplier}
      />
    </div>
  )
}
