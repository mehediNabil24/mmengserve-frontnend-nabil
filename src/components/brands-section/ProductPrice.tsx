import React from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { DownloadOutlined } from "@ant-design/icons";

const products = [
  { id: 1, name: "Product A", price: 150, quantity: 2 },
  { id: 2, name: "Product B", price: 300, quantity: 1 },
  { id: 3, name: "Product C", price: 100, quantity: 5 },
];

interface PdfDownloadButtonProps {
  label?: string;
  pdfUrl?: string; // optional for external link
  color?: string; // brand color (e.g., "#BA3437")
}

const PdfDownloadButton: React.FC<PdfDownloadButtonProps> = ({
  label = "Price List",
  color = "#222934",
}) => {
  const generatePDF = () => {
    const doc = new jsPDF();
    doc.text("Product List", 14, 20);

    const headers = [["ID", "Name", "Price", "Quantity", "Total"]];
    const rows = products.map((p) => [
      p.id.toString(),
      p.name,
      p.price.toString(),
      p.quantity.toString(),
      (p.price * p.quantity).toString(),
    ]);

    autoTable(doc, {
      head: headers,
      body: rows,
      startY: 30,
    });

    doc.save("product-list.pdf");
  };

  return (
    <button
      onClick={generatePDF}
      className="flex items-center gap-2 text-xs font-medium px-4 py-1 rounded-full shadow-sm transition-all duration-300 ease-in-out"
      style={{
        backgroundColor: color,
        color: "#fff",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.backgroundColor = "#000"; // darken on hover
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.backgroundColor = color;
      }}
    >
      <DownloadOutlined style={{ fontSize: 12 }} />
      {label}
    </button>
  );
};

export default PdfDownloadButton;
