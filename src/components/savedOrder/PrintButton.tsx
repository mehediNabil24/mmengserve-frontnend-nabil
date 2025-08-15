"use client"

import { Button, Tooltip } from "antd"
import { PrinterOutlined } from "@ant-design/icons"
import type { DataType } from "./SavedOrder"

interface PrintButtonProps {
  record: DataType
}

export default function PrintButton({ record }: PrintButtonProps) {
  const handlePrint = () => {
    const printWindow = window.open('', '', 'width=800,height=600')
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Quote ${record.ourQuoteReference}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              h1 { color: #00698C; }
              .header { background-color: #222934; color: white; padding: 10px; margin-bottom: 20px; }
              .info { margin-bottom: 10px; }
              @media print {
                body { padding: 0; }
                .no-print { display: none; }
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Quote Details</h1>
            </div>
            <div class="info"><strong>Our Quote Reference:</strong> ${record.ourQuoteReference}</div>
            <div class="info"><strong>Customer Reference:</strong> ${record.customerReference}</div>
            <div class="info"><strong>Requestor:</strong> ${record.requestorName}</div>
            <div class="info"><strong>Email:</strong> ${record.requestorEmail}</div>
            <div class="info"><strong>Quote Total:</strong> ${record.quoteTotal}</div>
            <div class="info"><strong>Date:</strong> ${record.date}</div>
            <div class="info"><strong>Status:</strong> ${record.status}</div>
            <div class="no-print" style="margin-top: 20px;">
              <button onclick="window.print()">Print</button>
              <button onclick="window.close()">Close</button>
            </div>
            <script>
              window.onload = function() {
                setTimeout(function() {
                  window.print();
                }, 200);
              }
            </script>
          </body>
        </html>
      `)
      printWindow.document.close()
    }
  }

  return (
    <Tooltip title="Print Quotation">
      <Button
        type="link"
        icon={<PrinterOutlined style={{ fontSize: 20 }} />}
        className="text-gray-500 p-0 h-auto min-w-0 hover:text-gray-600 font-roboto"
        onClick={handlePrint}
      />
    </Tooltip>
  )
}
