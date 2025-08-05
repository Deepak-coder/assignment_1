// src/utils/generateData.ts
// This function generates a 2D array with headers and data for the virtual table
// The first row contains headers, and the subsequent rows contain data cells
export const generateData = (rows: number, cols: number): string[][] => {
  const header = Array.from({ length: cols }, (_, c) => `Header ${c}`);
  const body = Array.from({ length: rows - 1 }, (_, r) =>
    Array.from({ length: cols }, (_, c) => `R${r}C${c}`)
  );
  return [header, ...body];
};
// This function generates a 2D array with the first row as headers and the rest as data rows,
// where each cell is filled with a string indicating its position (e.g., "R0