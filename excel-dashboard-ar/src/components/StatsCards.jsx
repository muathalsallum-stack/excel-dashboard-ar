const StatsCards = ({ data }) => {
  const totalDays = Object.keys(data).length;
  const totalRecords = Object.values(data).reduce((a,b)=>a+b.length,0);

  return (
    <div className="grid md:grid-cols-2 gap-4 mb-6">
      <div className="glass rounded-3xl p-6">
        <h3>عدد الأيام</h3>
        <p className="text-3xl font-bold">{totalDays}</p>
      </div>

      <div className="glass rounded-3xl p-6">
        <h3>إجمالي السجلات</h3>
        <p className="text-3xl font-bold">{totalRecords}</p>
      </div>
    </div>
  );
};

export default StatsCards;