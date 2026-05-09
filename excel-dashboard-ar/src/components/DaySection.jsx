import DataTable from "./DataTable";

const DaySection = ({ title, rows }) => {
  return (
    <div className="glass rounded-3xl p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-primary">{title}</h2>
        <span>{rows.length} سجل</span>
      </div>

      <DataTable rows={rows} />
    </div>
  );
};

export default DaySection;