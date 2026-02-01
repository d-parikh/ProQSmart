import "./App.css";
import UploadPage from "./pages/UploadPage/UploadPage.tsx";
import TablePage from "./pages/TablePage/TablePage.tsx";
import { BrowserRouter, Route } from "react-router";
import { Routes } from "react-router";
import TreeTable from "./pages/TreeTable/TreeTable.tsx";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UploadPage />} />
          <Route path="/table" element={<TablePage />} />
          <Route path="/tree-table" element={<TreeTable />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
