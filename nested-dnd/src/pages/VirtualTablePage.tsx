/* eslint-disable @typescript-eslint/no-explicit-any */

// src/pages/VirtualTablePage.tsx
import VirtualTable from '../component/virtualTable';
import { generateData } from '../utils/generateData';
import '../component/virtualTable.css';

const data = generateData(1000, 50); // 1000 rows x 50 columns

const VirtualTablePage = () => {
  return (
    <div className='table-wrapper'>
      <h2>📊 Assignment 2: Virtual Scroll Table with Frozen Columns</h2>
      <VirtualTable data={data} />
    </div>
  );
};

export default VirtualTablePage;

