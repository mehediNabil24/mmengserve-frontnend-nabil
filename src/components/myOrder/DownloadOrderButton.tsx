"use client"

import { Button, Tooltip } from "antd"
import { FilePdfOutlined } from "@ant-design/icons"
import type { DataType } from "./MyOrder"

interface DownloadOrderButtonProps {
  record: DataType
}

export default function DownloadOrderButton({ record }: DownloadOrderButtonProps) {
  const handleDownload = () => {
    // Create the file content
    const content = `Order Details\n\n` +
      `Order ID: ${record.orderId}\n` +
      `PO Reference: ${record.poReference}\n` +
      `Order Date: ${record.orderDate}\n` +
      `Requestor: ${record.requestor}\n` +
      `Status: ${record.status}\n` +
      `Order Total: ${record.orderTotal} ${record.currency}\n` +
      `Delivery Location: ${record.location}`

    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `order_${record.orderId}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <Tooltip title="Download Order Confirmation">
      <Button
        type="text"
        icon={<FilePdfOutlined />}
        className="text-green-600 hover:text-green-800 p-1"
        onClick={handleDownload}
      />
    </Tooltip>
  )
}
