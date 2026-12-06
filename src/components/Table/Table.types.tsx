import type { ReactNode, TableHTMLAttributes } from 'react';

// Defines the structure of one table row.
export interface TableRowData {
  // Each row contains an array of cell values.
  cells: ReactNode[];
}

// Defines the properties accepted by our Table component.
export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  // Column headings displayed in the table header.
  headers?: string[];

  // Rows containing the table data.
  rows?: TableRowData[];

  // Content displayed in the table footer.
  footer?: ReactNode;

  // Custom background colour for the table.
  backgroundColor?: string;

  // Custom text colour for the table.
  textColor?: string;

  // Background colour for the table header.
  headerColor?: string;

  // Controls whether the table appears disabled.
  disabled?: boolean;
}
