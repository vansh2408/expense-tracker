"use client";
import React from "react";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export type ExpenseRecord = {
  details: string;
  amount: number;
  category?: { name?: string };
  createdAt: string | Date;
};

export default function ExportButtons({
  records,
  total,
}: {
  records: ExpenseRecord[];
  total: number;
}) {
  // Download PDF with beautiful table
  const handleDownload = () => {
    const doc = new jsPDF({ format: "a4" });
    doc.setFontSize(18);
    doc.text("Expense Records", 14, 20);

    autoTable(doc, {
      startY: 30,
      head: [["#", "Details", "Amount", "Category", "Date"]],
      body: records.map((r, i) => [
        i + 1,
        r.details,
        r.amount,
        r.category?.name || "-",
        new Date(r.createdAt).toLocaleDateString(),
      ]),
      theme: "grid",
      headStyles: {
        fillColor: [220, 53, 69],
        textColor: 255,
        fontStyle: "bold",
      },
      styles: { fontSize: 12 },
      alternateRowStyles: { fillColor: [255, 240, 240] },
      margin: { left: 14, right: 14 },
    });

    // Place total at the bottom of the page
    const pageHeight = doc.internal.pageSize.getHeight();
    doc.setFontSize(14);
    doc.text(`Total: ${total.toFixed(2)}`, 14, pageHeight - 20);
    doc.save("expenses.pdf");
  };

  // WhatsApp share
  const handleWhatsApp = () => {
    let message = `Expense Records\n`;
    message += records
      .map(
        (r, i) =>
          `${i + 1}. ${r.details}: ${r.amount} (${
            r.category?.name || "-"
          }, ${new Date(r.createdAt).toLocaleDateString()})`
      )
      .join("\n");
    message += `\nTotal: ${total.toFixed(2)}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encoded}`, "_blank");
  };

  return (
    <div className="flex gap-2 mb-4">
      <button className="btn btn-outline" onClick={handleDownload}>
        Download PDF
      </button>
      <button className="btn btn-danger" onClick={handleWhatsApp}>
        WhatsApp
      </button>
      <span className="ml-4 font-bold text-danger">
        Filtered Total: {total.toFixed(2)}
      </span>
    </div>
  );
}
