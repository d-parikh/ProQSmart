import React from "react";
import { useLocation } from "react-router";
import ReactTable from "../../components/ReactTable";

const COLOR_SCALE: string[] = [
  "#7CD5A7",
  "#C0E8A9",
  "#FFFBB1",
  "#FFBC95",
  "#FF807E",
];


interface TableRow {
  Item_Code: string;
  Quantity: number;
  Estimated_Rate: number;
  Supplier1?: number;
  Supplier2?: number;
  Supplier3?: number;
  Supplier4?: number;
  Supplier5?: number;
}

interface LocationState {
  data: TableRow[];
}


const getPercentageDiff = (
  estimated: number,
  value: number
): string => {
  if (!estimated || isNaN(estimated)) return "";

  const diff = ((value - estimated) / estimated) * 100;
  return `${diff > 0 ? "+" : ""}${diff.toFixed(2)}%`;
};

const getColorByRank = (
  value: number,
  sortedValues: number[]
): string => {
  const rankMap = new Map<number, number>();

  sortedValues.forEach((v, i) => {
    if (!rankMap.has(v)) rankMap.set(v, i);
  });

  const rank = rankMap.get(value);
  return COLOR_SCALE[rank ?? 0] || "#ffffff";
};

const TablePage: React.FC = () => {
  const location = useLocation();
  const state = location.state as LocationState | null;
  const data: TableRow[] = state?.data ?? [];

  const supplierKeys: (keyof TableRow)[] = [
    "Supplier1",
    "Supplier2",
    "Supplier3",
    "Supplier4",
    "Supplier5",
  ];

  const columns = [
    {
      header: "Item Code",
      accessorKey: "Item_Code",
      sort: true,
    },
    {
      header: "Quantity",
      accessorKey: "Quantity",
      sort: true,
    },
    {
      header: "Estimated Rate",
      accessorKey: "Estimated_Rate",
      sort: true,
      cell: ({ row }: any) => (
        <p>₹{row.original.Estimated_Rate}</p>
      ),
    },
    ...supplierKeys.map((supplierKey, index) => ({
      header: `Supplier ${index + 1} (Rate)`,
      accessorKey: supplierKey,
      sort: true,
      cell: ({ row, getValue }: any) => {
        const value: number = getValue();
        const estimated: number = row.original.Estimated_Rate;

        const supplierValues: number[] = supplierKeys
          .map((key) => row.original[key])
          .filter((v): v is number => typeof v === "number");

        const sortedValues = [...supplierValues].sort(
          (a, b) => a - b
        );

        const bgColor = getColorByRank(value, sortedValues);

        return (
          <div
            style={{
              backgroundColor: bgColor,
              padding: "6px 8px",
              borderRadius: 6,
              textAlign: "center",
            }}
          >
            <div style={{ fontWeight: 600 }}>₹{value}</div>
            <div
              style={{
                fontSize: 11,
                color:
                  value > estimated ? "#b91c1c" : "#166534",
              }}
            >
              {getPercentageDiff(estimated, value)}
            </div>
          </div>
        );
      },
    })),
  ];

  return (
    <div>
      <ReactTable
        columns={columns}
        data={data}
        showColumnVisibilityDropdown
        showFreezeDropdown
      />
    </div>
  );
};

export default TablePage;
