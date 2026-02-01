import React, { ChangeEvent } from "react";
import { useNavigate } from "react-router";
import * as XLSX from "xlsx";
import "./UploadPage.css";

type ExcelRow = Record<string, string | number | null>;

const UploadPage: React.FC = () => {
  const navigate = useNavigate();

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (evt: ProgressEvent<FileReader>) => {
      const data = evt.target?.result;
      if (!data) return;

      const workbook = XLSX.read(data, { type: "binary" });

      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      const jsonData: ExcelRow[] = XLSX.utils.sheet_to_json(worksheet, {
        defval: "",
      });

      navigate("/table", { state: { data: jsonData } });
    };

    reader.readAsBinaryString(file);
  };

  return (
    <div className="containerStyle">
      <div className="cardStyle">
        <h2 className="titleStyle">Upload Supplier Excel</h2>
        <p className="subtitleStyle">
          Upload an Excel (.xlsx) file to generate supplier heatmap comparison
        </p>

        <label className="uploadBtn">
          Choose Excel File
          <input
            type="file"
            accept=".xlsx"
            onChange={handleFileUpload}
            style={{ display: "none" }}
          />
        </label>

        <p className="hintStyle">Supported format: .xlsx</p>
      </div>
    </div>
  );
};

export default UploadPage;