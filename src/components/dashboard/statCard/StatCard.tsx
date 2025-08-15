/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState } from "react"
import { DatePicker } from "antd"
import type { RangePickerProps } from "antd/es/date-picker"
import moment from "moment"

interface StatCardProps {
  title: string
  value: string

  showFilter?: boolean
}

function StatCard({ title, value,  showFilter }: StatCardProps) {
  const [filter, setFilter] = useState("thisMonth")
  const [, setCustomRange] = useState<[moment.Moment, moment.Moment] | null>(null)

  const onRangeChange: RangePickerProps["onChange"] = (dates) => {
    setCustomRange(dates as [any, any])
    // You can fetch/update data based on selected range here
  }

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 flex-1">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-medium font-roboto text-gray-600">{title}</h3>

        {showFilter && (
          <div className="flex gap-2 items-center">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border rounded px-2 py-1 text-sm"
            >
              <option value="thisMonth">This Month</option>
              <option value="customRange">Custom Range</option>
            </select>

            <div
              className={`transition-all duration-300 overflow-hidden ${
                filter === "customRange" ? "max-w-[200px] opacity-100 ml-2" : "max-w-0 opacity-0"
              }`}
            >
              <DatePicker.RangePicker onChange={onRangeChange} size="small" />
            </div>
          </div>
        )}
      </div>

      <div className="text-3xl font-bold text-gray-900 font-roboto mb-1">{value}</div>
    
    </div>
  )
}

export default function StatsCards() {
  const stats = [
    {
      title: "Total Order Requests",
      value: "12,345",
   
      showFilter: true, // only this card has filter
    },
    {
      title: "Total Brands",
      value: "88",
      
    },
    {
      title: "Total Supplier",
      value: "25",
     
    },
  ]

  return (
    <div className="p-2">
      <div className="flex gap-6 max-w-8xl">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
         
            showFilter={stat.showFilter}
          />
        ))}
      </div>
    </div>
  )
}
