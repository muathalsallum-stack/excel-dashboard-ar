import { useState } from "react";

import Header from "./components/Header";
import UploadSection from "./components/UploadSection";
import StatsCards from "./components/StatsCards";
import DaySection from "./components/DaySection";
import ActionButtons from "./components/ActionButtons";

import { mockData } from "./data/mockData";
import { parseExcelFile } from "./utils/excelParser";
import { exportToPDF } from "./utils/pdfExport";

function App() {
  const [data, setData] = useState(mockData);

  const handleUpload = async (file) => {
    const parsed = await parseExcelFile(file);
    setData(parsed);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <Header />

      <UploadSection onUpload={handleUpload} />

      <StatsCards data={data} />

      <ActionButtons
        onPrint={() => window.print()}
        onPDF={() => exportToPDF(data)}
      />

      {Object.entries(data).map(([day, rows]) => (
        <DaySection key={day} title={day} rows={rows} />
      ))}
    </div>
  );
}

export default App;