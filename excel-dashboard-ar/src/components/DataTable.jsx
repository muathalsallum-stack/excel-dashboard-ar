const DataTable = ({ rows }) => {
  if (!rows.length) return <p>لا توجد بيانات</p>;

  const columns = Object.keys(rows[0]);

  return (
    <div className="overflow-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-primary text-white">
            {columns.map((col) => (
              <th key={col} className="p-3 text-right">{col}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="table-row border-b">
              {columns.map((col) => (
                <td key={col} className="p-3">{row[col]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;