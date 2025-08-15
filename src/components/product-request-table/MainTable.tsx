/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import {
  Button,
  Input,
  Select,
  Typography,
  TableColumnsType,
} from "antd";


import BottomSection from "./BottomSection";
import { ProductRow } from "@/types";
import TopBar from "./TapBar";

import './table.css'
import {  X } from "lucide-react";

import { TbCheck } from "react-icons/tb";
import { FaRegTrashAlt } from "react-icons/fa";
import TablePage from "./Table";



const productList = [
  {
    name: "Product-Name/Part",
    brand: "Allen-Bradly",
    price: "$500",
    eta: "15 Days",
    total: "780.222",
    hsCode: "5882265265",
    coo: "Germany",
    weight: "440522 KG",
    quantity: 24,
  },
  {
    name: "Other Product",
    brand: "Siemens",
    price: "$100",
    eta: "30 Days",
    total: "1000.000",
    hsCode: "9988776655",
    coo: "Japan",
    weight: "123000 KG",
    quantity: 10,
  },
  {
    name: "XZCR1512040A3",
    brand: "Schneider Electric",
    price: "$100",
    eta: "30 Days",
    total: "1000.000",
    hsCode: "9988776655",
    coo: "Japan",
    weight: "123000 KG",
    quantity: 20,
  },
  {
    name: "Other shop",
    brand: "Siemens",
    price: "$100",
    eta: "30 Days",
    total: "1000.000",
    hsCode: "9988776655",
    coo: "Japan",
    weight: "123000 KG",
    quantity: 10,
  },
];

const allBrands = Array.from(new Set(productList.map((p) => p.brand))).filter(Boolean) as string[];
const similarProductsList = productList.map((p) => p.name);

export default function QuotationTable() {
  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<ProductRow[]>(
    Array.from({ length: 20 }, (_, i) => ({
      key: String(i + 1),
      id: 1+i,
      productName: "",
      brand: "",
      quantity: "",
      price: "",
      eta: "",
      total: "",
      hsCode: "",
      coo: "",
      weight: "",
      isProductValid: undefined,
      similarProducts: [],
    }))
  );

//  const deleteRow = (key: string) => {
//     setDataSource(prev => prev.filter(item => item.key !== key));
//   };

// const handleDataDelete = (key: string) => {
//   console.log("Before delete:", dataSource);
//   console.log("Trying to delete:", key);

//   setDataSource((prev) => prev.filter((item) => item.key !== key));
  
//   console.log("Deleted:", key);
// };
const deleteRow = (key: string) => {
  setDataSource((prev) => {
    const updated = prev.filter(item => item.key !== key);
    return updated.map((item, index) => ({
      ...item,
      id: index + 1
    }));
  });
};

const handleDataDelete = (key: string) => {
  console.log("Before delete:", dataSource);
  console.log("Trying to delete:", key);

  setDataSource((prev) => {
    const updated = prev.filter((item) => item.key !== key);
    return updated.map((item, index) => ({
      ...item,
      id: index + 1
    }));
  });

  console.log("Deleted:", key);
};



  useEffect(() => {
    const saved = localStorage.getItem("products");
    if (saved) {
      setDataSource(JSON.parse(saved));
    }
  }, []);

  const updateRow = (key: string, field: string, value: any) => {
    setDataSource((prev) =>
      prev.map((row) => {
        if (row.key !== key) return row;

        if (field === "productName") {
          const matched = productList.find(
            (p) => p.name.toLowerCase() === value.toLowerCase()
          );

          const similar = similarProductsList.filter((p) =>
            p.toLowerCase().includes(value.toLowerCase())
          );

          if (matched) {
            return {
              ...row,
              productName: matched.name,
              brand: matched.brand,
              price: matched.price,
              eta: matched.eta,
              total: matched.total,
              hsCode: matched.hsCode,
              coo: matched.coo,
              weight: matched.weight,
              quantity: String(matched.quantity),
              isProductValid: true,
              similarProducts: similar,
            };
          } else {
            return {
              ...row,
              productName: value,
              brand: "",
              price: "",
              eta: "",
              total: "",
              hsCode: "",
              coo: "",
              weight: "",
              quantity: "",
              isProductValid: false,
              similarProducts: similar,
            };
          }
        }

        if (field === "quantity") {
          return { ...row, quantity: String(value) };
        }
        return { ...row, [field]: value };
      })
    );
  };

  const columns: TableColumnsType<ProductRow> = [
    { title: "#", dataIndex: "id", width: 50, align: "center" },
    {
  title: "Brand",
  dataIndex: "brand",
  width: 150,
  align: "center",
  render: (text: string, record: ProductRow) => {
    if (record.isProductValid === false) {
      return (
        <Select
          size="small"
          className="brand-select"
          style={{ 
            width: "100%",
            fontFamily: "Roboto",
            fontSize: "16px"
          }}
          placeholder="Select brand"
          value={text || undefined}
          onChange={(value) => updateRow(record.key, "brand", value)}
          options={allBrands.map((brand) => ({ 
            label: brand, 
            value: brand,
            style: { fontSize: "16px" } // Ensure options have same size
          }))}
          allowClear
          dropdownStyle={{
            fontFamily: "Roboto",
            fontSize: "16px"
          }}
        />
      );
    }
    return <Typography.Text style={{ fontSize: "16px", fontFamily: "Roboto" }}>{text || ""}</Typography.Text>;
  },
},
    {
      title: "Part Number/Product Name",
      dataIndex: "productName",
      width: 250,
      align: "center",
      render: (text: string, record: ProductRow) => (
     <div style={{ position: "relative",  fontFamily: "Roboto",cursor: "pointer" }}>
  <Input
    value={text}
    size="small"
    onFocus={() => setFocusedKey(record.key)}
    onBlur={() => setTimeout(() => setFocusedKey(null), 200)}
    onChange={(e) => updateRow(record.key, "productName", e.target.value)}
    style={{
      backgroundColor:
        record.isProductValid === false
          ? "#FF8282"
          : record.isProductValid
          ? "#B2DBC1"
          : undefined,
      cursor: "pointer",
      // record.isProductValid === false ? "pointer" : "default"
      border: "1px solid transparent",
      padding: "4px 11px",
      
      paddingRight:
        record.isProductValid !== undefined ? 30 : undefined, 
    }}
  />

  {/* ✅ Show ✔ if valid, ❌ if invalid */}
  {record.isProductValid !== undefined && (
    <span
      style={{
        position: "absolute",
        right: 10,
        top: "50%",
        transform: "translateY(-50%)",
        color: record.isProductValid ? "#219653" : "#D32F2F",
        fontSize: 16,
        fontWeight: "bold",
      }}
    >
      {record.isProductValid ? <TbCheck /> : <X onClick={() => handleDataDelete(record.key)} className="!text-sm"/>}
    </span>
  )}

  {/*  Similar products dropdown */}
  {focusedKey === record.key && record.similarProducts?.length > 0 && (
    <div
      style={{
        position: "absolute",
        top: 38,
        left: 0,
        zIndex: 99,
        background: "#fff",
        border: "1px solid #ccc",
        width: "100%",
        borderRadius: 4,
        boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
        padding: "6px",
      }}
    >
      <Typography.Text strong style={{  }}>
        Similar Products
      </Typography.Text>
      {record.similarProducts.map((p, idx) => (
        <div
          key={idx}
          onClick={() => {
            updateRow(record.key, "productName", p);
            setFocusedKey(null);
          }}
          style={{
            cursor: "pointer",
            // fontSize: 13,
            padding: "4px 2px",
            color: "#222",
            borderRadius: 2,
            marginTop: 4,
          }}
        >
          {p}
        </div>
      ))}
    </div>
  )}
</div>


      ),
    },


    {
      title: "Qty",
      dataIndex: "quantity",
      width: 100,
      align: "center",
      render: (text: string) => (
        <Input
          value={text}
          size="small"
          readOnly
          style={{
            textAlign: "center",
            backgroundColor: "transparent",
            padding: 0,
            color: "#222",
            fontSize: 14,
            cursor: "default",
            border: "none",
          }}
        />
      ),
    },
    { title: "Unit Price (excl. VAT)", dataIndex: "price", width: 100, align: "center" ,},
    { title: "Lead Time", dataIndex: "eta", width: 120, align: "center" },
    { title: "Lead Time", dataIndex: "total", width: 100, align: "center" },
    { title: "Commodity Code", dataIndex: "hsCode", width: 120, align: "center" },
    { title: "Country Of Origin", dataIndex: "coo", width: 80, align: "center" },
    { title: "Unit Weight (kg)", dataIndex: "weight", width: 120, align: "center" },
    {
      title: "Action",
      key: "action",
      width: 80,
      align: "center",
      render: (_: any, record: ProductRow) => (
        <Button
          type="text"
          danger
          size="small"
          icon={<FaRegTrashAlt  className="text-[16px]"/>}
          onClick={() => deleteRow(record.key)}
        />
      ),
    },
  ];

  return (
  
    <div className="lg:max-w-[1500px] mx-auto mb-6 px-4">
      <div style={{ background: "#fff", paddingBottom: 24 }} className="mb-10 px-4">
      <TopBar dataSource={dataSource} setDataSource={setDataSource} />
    
      <TablePage columns={columns} dataSource={dataSource} />

      <BottomSection dataSource={dataSource} setDataSource={setDataSource} />
    </div>
    </div>
 

  );
}
