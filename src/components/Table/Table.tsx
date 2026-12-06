import styled from 'styled-components';
import type { TableProps } from './Table.types';

// This container allows horizontal scrolling on small screens.
const TableContainer = styled.div`
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  border-radius: 8px;
`;

// Create the main styled HTML table.
const StyledTable = styled.table<{
  $backgroundColor?: string;
  $textColor?: string;
  $disabled?: boolean;
}>`
  width: 100%;
  min-width: 400px;
  border-collapse: collapse;
  font-family: Arial, sans-serif;

  /* Change the background to grey when disabled. */
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor || '#ffffff'};

  /* Change the text colour when disabled. */
  color: ${({ $textColor, $disabled }) => ($disabled ? '#666666' : $textColor || '#1e293b')};

  /* Show that the table is disabled. */
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};

  opacity: ${({ $disabled }) => ($disabled ? 0.7 : 1)};

  /* Responsive styling for smaller screens. */
  @media (max-width: 600px) {
    min-width: 320px;
    font-size: 14px;
  }
`;

// Style the table header section.
export const TableHeader = styled.thead<{
  $headerColor?: string;
  $disabled?: boolean;
}>`
  background-color: ${({ $headerColor, $disabled }) =>
    $disabled ? '#cccccc' : $headerColor || '#2563eb'};

  color: ${({ $disabled }) => ($disabled ? '#666666' : '#ffffff')};
`;

// Style individual table rows.
export const TableRow = styled.tr`
  border-bottom: 1px solid #e2e8f0;
`;

// Style the column heading cells.
export const TableHeading = styled.th`
  padding: 12px 16px;
  text-align: left;
  font-weight: 600;

  @media (max-width: 600px) {
    padding: 8px 10px;
  }
`;

// Style the regular table cells.
export const TableCell = styled.td`
  padding: 12px 16px;
  text-align: left;

  @media (max-width: 600px) {
    padding: 8px 10px;
  }
`;

// Style the footer section.
export const TableFooter = styled.tfoot<{
  $disabled?: boolean;
}>`
  background-color: ${({ $disabled }) => ($disabled ? '#cccccc' : '#f1f5f9')};

  font-weight: 600;
`;

// Reusable React Table component.
export const Table = ({
  headers = ['Name', 'Course', 'Status'],
  rows = [
    {
      cells: ['Mariam', 'Web Development', 'Active'],
    },
    {
      cells: ['John', 'Software Testing', 'Active'],
    },
  ],
  footer = 'Total Students: 2',
  backgroundColor,
  textColor,
  headerColor,
  disabled = false,
  ...rest
}: TableProps) => {
  return (
    <TableContainer>
      <StyledTable
        $backgroundColor={backgroundColor}
        $textColor={textColor}
        $disabled={disabled}
        aria-disabled={disabled}
        {...rest}
      >
        {/* Table header containing column headings */}
        <TableHeader $headerColor={headerColor} $disabled={disabled}>
          <TableRow>
            {headers.map((header, index) => (
              <TableHeading key={index} scope="col">
                {header}
              </TableHeading>
            ))}
          </TableRow>
        </TableHeader>

        {/* Table body containing rows and cells */}
        <tbody>
          {rows.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {row.cells.map((cell, cellIndex) => (
                <TableCell key={cellIndex}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </tbody>

        {/* Table footer spanning all columns */}
        <TableFooter $disabled={disabled}>
          <TableRow>
            <TableCell colSpan={Math.max(headers.length, 1)}>{footer}</TableCell>
          </TableRow>
        </TableFooter>
      </StyledTable>
    </TableContainer>
  );
};

export default Table;
