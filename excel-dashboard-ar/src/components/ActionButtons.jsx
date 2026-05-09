const ActionButtons = ({ onPrint, onPDF }) => {
  return (
    <div className="flex gap-4 mb-6">
      <button onClick={onPDF} className="bg-primary text-white px-5 py-3 rounded-xl">
        تحميل PDF
      </button>

      <button onClick={onPrint} className="bg-secondary text-white px-5 py-3 rounded-xl">
        طباعة
      </button>
    </div>
  );
};

export default ActionButtons;