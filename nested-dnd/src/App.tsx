import { useState } from 'react';
import DragAndDropPage from './pages/DragAndDropPage';
import VirtualTablePage from './pages/VirtualTablePage';

function App() {
  const [activeTab, setActiveTab] = useState<'dnd' | 'table'>('dnd');

  return (
    <div>
      <div style={{
      position: 'sticky',         // stays at top while scrolling
      top: 0,
      zIndex: 10,
      backgroundColor: '',
      padding: '10px 0',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      display: 'flex',
      justifyContent: 'center',
      gap: 20,
      }}>
        <button onClick={() => setActiveTab('dnd')}>Assignment 1: Drag & Drop</button>
        <button onClick={() => setActiveTab('table')}>Assignment 2: Virtual Table</button>
      </div>

      {activeTab === 'dnd' && <DragAndDropPage />}
      {activeTab === 'table' && <VirtualTablePage />}
    </div>
  );
}

export default App;

