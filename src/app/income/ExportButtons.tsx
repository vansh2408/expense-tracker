"use client";

import React from "react";
import jsPDF from "jspdf";

export default function ExportButtons({
  records,
  total,
}: {
  records: any[];
  total: number;
}) {
  // Download PDF
  const handleDownload = () => {
    const doc = new jsPDF({ format: "a4" });
    doc.setFontSize(16);
    doc.text("Income Records", 14, 20);
    let y = 35;
    doc.setFontSize(12);
    records.forEach((r, i) => {
      doc.text(
        `${i + 1}. ${r.source} | ${r.amount} | ${new Date(
          r.createdAt
        ).toLocaleDateString()}`,
        14,
        y
      );
      y += 10;
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });
    doc.text(`Total: ${total.toFixed(2)}`, 14, y + 10);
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
