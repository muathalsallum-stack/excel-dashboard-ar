const UploadSection = ({ onUpload }) => {
  return (
    <div className="glass rounded-3xl p-8 mb-8">
      <input
        type="file"
        accept=".xlsx,.xls"
        onChange={(e) => onUpload(e.target.files[0])}
      />
    </div>
  );
};

export default UploadSection;