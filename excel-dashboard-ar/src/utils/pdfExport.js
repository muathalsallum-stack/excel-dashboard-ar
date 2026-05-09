import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportToPDF = (data) => {
  const doc = new jsPDF();
  let y = 20;

  doc.text("تقرير البيانات الأسبوعي", 105, y, { align: "center" });
  y += 10;

  Object.entries(data).forEach(([day, rows]) => {
    doc.text(day, 14, y);
    y += 5;

    if (rows.length) {
      autoTable(doc, {
        startY: y,
        head: [Object.keys(rows[0])],
        body: rows.map(Object.values),
      });

      y = doc.lastAutoTable.finalY + 10;
    }
  });

  doc.save("weekly-report.pdf");
};