// SupplierHeatmapTable.jsx
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import React, { useState } from "react";
import { useLocation } from "react-router";
import { flexRender, getSortedRowModel } from "@tanstack/react-table";
import "./ReactTable.css";

export default function ReactTable(props) {
  const { columns, showColumnVisibilityDropdown, showFreezeDropdown } = props;
  const location = useLocation();
  const data = location.state?.data;
  console.log(data);
  const [sorting, setSorting] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});
  const [showColumnDropdown, setShowColumnDropdown] = React.useState(false);
  const [freezeCount, setFreezeCount] = React.useState(0);

  const table = useReactTable({
    columns,
    data,
    state: {
      sorting,
      columnVisibility,
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,

    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(), // 🔥 REQUIRED
  });

  const { getHeaderGroups, getRowModel } = table;

  const frozenColumnIds = React.useMemo(() => {
    if (freezeCount <= 0) return [];

    return table
      .getAllLeafColumns()
      .slice(0, freezeCount)
      .map((col) => col.id);
  }, [freezeCount, table]);

  if (!data || data.length === 0) {
    return <p style={{ padding: 20 }}>No data available</p>;
  }

  return (
    <div className="wrapper">
        <h1>Supplier Cost Comparison & Variance Analysis</h1>
        <p style={{color: "#de5978"}}>Note: Use filters to enhance data visibility.</p>
        <div className="container">
        <div className="columnFilter">
            {showFreezeDropdown && (
            <div className="freeze-wrapper">
                <label className="freeze-label">Freeze Columns:</label>
                <select
                className="freeze-select"
                value={freezeCount}
                onChange={(e) => setFreezeCount(Number(e.target.value))}
                >
                <option value={0}>None</option>
                <option value={1}>Freeze first column</option>
                <option value={2}>Freeze first two columns</option>
                <option value={3}>Freeze first three columns</option>
                </select>
            </div>
            )}
            {showColumnVisibilityDropdown && (
            <div className="toolbarStyle">
                <button
                className="dropdownButton"
                onClick={() => setShowColumnDropdown((prev) => !prev)}
                >
                Columns ▾
                </button>

                {showColumnDropdown && (
                <div className="dropdownMenu">
                    {table.getAllLeafColumns().map((column) => (
                    <label key={column.id} className="dropdownItem">
                        <input
                        type="checkbox"
                        checked={column.getIsVisible()}
                        onChange={column.getToggleVisibilityHandler()}
                        />
                        {column.columnDef.header}
                    </label>
                    ))}
                </div>
                )}
            </div>
            )}
        </div>

        <div style={{ overflowX: "auto", maxWidth: "100%" }}>
            <table className="tableStyle">
            <thead>
                {getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} style={{ backgroundColor: "#f7f9fc" }}>
                    {headerGroup.headers.map((header, index) => {
                    const isFrozen = frozenColumnIds.includes(header.column.id);

                    const leftOffset = frozenColumnIds
                        .slice(0, index)
                        .reduce((acc, colId) => {
                        const col = table.getColumn(colId);
                        return acc + (col?.getSize() || 120);
                        }, 0);

                    return (
                        <th
                        key={header.id}
                        className="thStyle"
                        style={{
                            position: isFrozen ? "sticky" : "static",
                            left: isFrozen ? leftOffset : undefined,
                            zIndex: isFrozen ? 3 : 1,
                            background: "#f7f9fc",
                        }}
                        >
                        {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                        )}
                        </th>
                    );
                    })}
                </tr>
                ))}
            </thead>
            <tbody>
                {getRowModel().rows.map((row) => (
                <tr key={row.id}>
                    {row.getVisibleCells().map((cell, index) => {
                    const isFrozen = frozenColumnIds.includes(cell.column.id);

                    const leftOffset = frozenColumnIds
                        .slice(0, index)
                        .reduce((acc, colId) => {
                        const col = table.getColumn(colId);
                        return acc + (col?.getSize() || 120);
                        }, 0);

                    return (
                        <td
                        key={cell.id}
                        className="tdStyle"
                        style={{
                            position: isFrozen ? "sticky" : "static",
                            left: isFrozen ? leftOffset : undefined,
                            background: isFrozen ? "#ffffff" : undefined,
                            zIndex: isFrozen ? 2 : 1,
                        }}
                        >
                        {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                        )}
                        </td>
                    );
                    })}
                </tr>
                ))}
            </tbody>
            </table>
        </div>
        </div>
    </div>
  );
}
