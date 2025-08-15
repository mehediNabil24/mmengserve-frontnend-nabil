"use client"

import React, { useEffect } from "react"
import { Modal, Button, Input, Select, Upload, UploadProps } from "antd"
import { Controller, useForm } from "react-hook-form"
import { UploadOutlined } from "@ant-design/icons"

const { Option } = Select

interface AddSupplierFormData {
  image: FileList | null
  customerName: string
  email: string
  markupMargin: string
  currency: string
  status: "Active" | "Inactive"
}

interface AddSupplierModalProps {
  visible: boolean
  onCancel: () => void
  onSave: (values: AddSupplierFormData) => void
}

const AddSupplierModal: React.FC<AddSupplierModalProps> = ({ visible, onCancel, onSave }) => {
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<AddSupplierFormData>({
    defaultValues: {
      image: null,
      customerName: "",
      email: "",
      markupMargin: "",
      currency: "USD",
      status: "Active",
    },
  })

  useEffect(() => {
    if (!visible) reset()
  }, [visible, reset])

  const handleFormSave = (data: AddSupplierFormData) => {
    onSave(data)
    onCancel()
  }

  const uploadProps: UploadProps = {
    beforeUpload: (file) => {
      setValue("image", {
        0: file,
        length: 1,
        // item: (_: number) => file,
      } as unknown as FileList)
      return false // Prevent auto-upload
    },
    showUploadList: true,
    maxCount: 1,
  }

  return (
    <Modal
      title={<div className="text-xl font-semibold text-center text-gray-800">Add Supplier</div>}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={720}
      centered
      className="add-supplier-modal"
    >
      <form onSubmit={handleSubmit(handleFormSave)} className="pt-2 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Upload Image */}
          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Image</label>
            <Controller
              name="image"
              control={control}
              render={() => (
                <Upload {...uploadProps}>
                  <Button
                    icon={<UploadOutlined />}
                    className="w-full border-gray-300 rounded-lg"
                  >
                    Upload Image
                  </Button>
                </Upload>
              )}
            />
          </div>

          {/* Customer Name */}
          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Customer Name</label>
            <Controller
              name="customerName"
              control={control}
              rules={{ required: "Customer name is required" }}
              render={({ field }) => (
                <Input
                  {...field}
                  size="large"
                  placeholder="Tech Zone"
                  className="rounded-lg"
                />
              )}
            />
            {errors.customerName && <p className="text-xs text-red-500 mt-1">{errors.customerName.message}</p>}
          </div>

          {/* Email */}
          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <Controller
              name="email"
              control={control}
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  size="large"
                  placeholder="example@domain.com"
                  className="rounded-lg"
                />
              )}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          {/* Markup Margin */}
          {/* <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Markup Margin (%)</label>
            <Controller
              name="markupMargin"
              control={control}
              rules={{ required: "Markup margin is required" }}
              render={({ field }) => (
                <Input
                  {...field}
                  size="large"
                  placeholder="15%"
                  className="rounded-lg"
                />
              )}
            />
            {errors.markupMargin && <p className="text-xs text-red-500 mt-1">{errors.markupMargin.message}</p>}
          </div> */}

          {/* Currency */}
          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
            <Controller
              name="currency"
              control={control}
              rules={{ required: "Currency is required" }}
              render={({ field }) => (
                <Select {...field} size="large" className="w-full rounded-lg">
                  <Option value="USD">USD</Option>
                  <Option value="EUR">EUR</Option>
                  <Option value="GBP">GBP</Option>
                  <Option value="CAD">CAD</Option>
                  <Option value="AUD">AUD</Option>
                </Select>
              )}
            />
            {errors.currency && <p className="text-xs text-red-500 mt-1">{errors.currency.message}</p>}
          </div>

          {/* Status */}
          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select {...field} size="large" className="w-full rounded-lg">
                  <Option value="Active">Active</Option>
                  <Option value="Inactive">Inactive</Option>
                </Select>
              )}
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            className="rounded-lg bg-gray-800 text-white border-gray-800 hover:bg-gray-700"
          >
            Save Supplier
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default AddSupplierModal
