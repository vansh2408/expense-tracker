"use client";

import React from "react";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export type IncomeRecord = {
  source: string;
  amount: number;
  createdAt: string | Date;
};

export default function ExportButtons({
  records,
  total,
}: {
  records: IncomeRecord[];
  total: number;
}) {
  // Download PDF with beautiful table
  const handleDownload = () => {
    const doc = new jsPDF({ format: "a4" });
    doc.setFontSize(18);
    doc.text("Income Records", 14, 20);

    autoTable(doc, {
      startY: 30,
      head: [["#", "Source", "Amount", "Date"]],
      body: records.map((r, i) => [
        i + 1,
        r.source,
        r.amount,
        new Date(r.createdAt).toLocaleDateString(),
      ]),
      theme: "grid",
      headStyles: {
        fillColor: [40, 167, 69],
        textColor: 255,
        fontStyle: "bold",
      },
      styles: { fontSize: 12 },
      alternateRowStyles: { fillColor: [240, 255, 244] },
      margin: { left: 14, right: 14 },
    });

    // Place total at the bottom of the page
    const pageHeight = doc.internal.pageSize.getHeight();
    doc.setFontSize(14);
    doc.text(`Total: ${total.toFixed(2)}`, 14, pageHeight - 20);
    doc.save("income.pdf");
  };

  // WhatsApp share (as text summary)
  const handleWhatsApp = () => {
    let message = `Income Records\n`;
    message += records
      .map(
        (r, i) =>
          `${i + 1}. ${r.source}: ${r.amount} (${new Date(
            r.createdAt
          ).toLocaleDateString()})`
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
      <button className="btn btn-success" onClick={handleWhatsApp}>
        WhatsApp
      </button>
      <span className="ml-4 font-bold text-success">
        Filtered Total: {total.toFixed(2)}
      </span>
    </div>
  );
}
