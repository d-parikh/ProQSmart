import React, { useState, ReactNode } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import "./TreeTable.css";

type NodeType = "category" | "subcategory1" | "item";

interface TreeNode {
  id: string;
  name: string;
  rate: number;
  quantity: number;
  type: NodeType;
  description?: string;
  children?: TreeNode[];
}

const sampleData: TreeNode[] = [
  {
    id: "1",
    name: "Aerspace Parts",
    rate: 15000,
    quantity: 10,
    type: "category",
    children: [
      {
        id: "1-1",
        name: "Structural",
        rate: 7000,
        quantity: 5,
        type: "subcategory1",
        children: [
          {
            id: "1-1-1",
            name: "Support strut for seat mounting",
            rate: 4000,
            quantity: 50,
            type: "item",
            children: [
              {
                id: "1-1-1-1",
                name: "ITEM-1234",
                rate: 4500,
                quantity: 22,
                type: "item",
                description: "Aerospace parts flying",
              },
            ],
          },
          {
            id: "1-1-2",
            name: "Support strut for seat mounting",
            rate: 4800,
            quantity: 20,
            type: "item",
            children: [
              {
                id: "1-1-2-1",
                name: "ITEM-1235",
                rate: 40,
                quantity: 20,
                type: "item",
                description: "Aerospace parts flying",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "2",
    name: "Precision Components",
    rate: 20000,
    quantity: 10,
    type: "category",
    children: [
      {
        id: "2-1",
        name: "Fasteners",
        rate: 5000,
        quantity: 5,
        type: "subcategory1",
        children: [
          {
            id: "2-1-1",
            name: "Titanium aerospace bolt",
            rate: 4600,
            quantity: 12,
            type: "item",
            children: [
              {
                id: "2-1-1-1",
                name: "ITEM-2122",
                rate: 4600,
                quantity: 12,
                type: "item",
                description: "Aerospace parts flying",
              },
            ],
          },
          {
            id: "2-1-2",
            name: "Titanium aerospace bolt",
            rate: 3000,
            quantity: 20,
            type: "item",
            children: [
              {
                id: "2-1-2-1",
                name: "ITEM-2123",
                rate: 4500,
                quantity: 16,
                type: "item",
                description: "Aerospace parts flying",
              },
            ],
          },
        ],
      },
    ],
  },
];

const TreeTable: React.FC = () => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string): void => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderRow = (node: TreeNode, depth = 0): ReactNode => {
    const hasChildren = Boolean(node.children?.length);
    const isExpanded = expanded[node.id];

    return (
      <React.Fragment key={node.id}>
        <tr className="row">
          <td className="cell name-cell">
            <div className="name-wrapper" style={{ paddingLeft: depth * 24 }}>
              {hasChildren ? (
                <button
                  className="expand-btn"
                  onClick={() => toggleExpand(node.id)}
                >
                  {isExpanded ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                </button>
              ) : (
                <span className="expand-placeholder" />
              )}

              <span className={`node-name ${node.type}`}>
                {node.name}
                {node.description && ` - ${node.description}`}
              </span>
            </div>
          </td>

          <td className="cell number">₹{node.rate.toLocaleString()}</td>

          <td className="cell number">{node.quantity}</td>
        </tr>

        {hasChildren &&
          isExpanded &&
          node.children!.map((child) => renderRow(child, depth + 1))}
      </React.Fragment>
    );
  };

  return (
    <div className="page">
      <div className="table-card">
        <table className="tree-table">
          <thead>
            <tr>
              <th>Category / Item</th>
              <th className="right">Est. Rate</th>
              <th className="right">Qty</th>
            </tr>
          </thead>
          <tbody>{sampleData.map((node) => renderRow(node))}</tbody>
        </table>
      </div>
    </div>
  );
};

export default TreeTable;
