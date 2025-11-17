export interface Container {
  id: string; // Unique identifier, e.g., container number
  location: string; // Raw location string, e.g., A2-22-05-1
  block: string; // e.g., 'A2'
  bay: number; // The bay used for rendering on the grid (e.g., 21 or 23 for a 40' cont)
  row: number; // e.g., 5
  tier: number; // e.g., 1
  owner: string; // e.g., 'MAERSK'
  size: 20 | 40; // Size of the container
  isMultiBay: boolean; // Is this a 40' container occupying two bay slots?
  partType?: 'start' | 'end'; // Which part of the 40' container this is
  vessel?: string; // e.g., 'ZHONG GU KUN MING'
}

export interface ParseStats {
  totalRows: number;
  createdContainers: number;
  skippedRows: number;
}

export interface ParseResult {
  containers: Container[];
  stats: ParseStats;
  vessels: string[]; // A unique, sorted list of vessel names found in the file
}