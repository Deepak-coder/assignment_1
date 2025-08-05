// src/pages/DragAndDropPage.tsx
import { useState } from 'react';
import { DndContext, type DragEndEvent } from '@dnd-kit/core';
import { NestedItem } from '../component/nestedItems';
import { type Item } from '../types/item';
import { findItem, isDescendant, insertItem, removeItem } from '../utils/treeUtils';

const initialData: Item[] = [
  {
    id: '1',
    title: 'Item 1',
    children: [
      { id: '1-1', title: 'Item 1.1' },
      { id: '1-2', title: 'Item 1.2' },
    ],
  },
  {
    id: '2',
    title: 'Item 2',
    children: [],
  },
  {
    id: '3',
    title: 'Item 3',
    children: [],
  },
];

// // const initialData: Item[] = [
// //   { id: '1', title: 'Item 1', children: [{ id: '1-1', title: 'Item 1.1' }] },
// //   { id: '2', title: 'Item 2', children: [] },
// // ];

// const initialData: Item[] = [
//   {
//     id: '1',
//     title: 'Item 1',
//     children: [
//       { id: '1-1', title: 'Item 1.1' },
//       { id: '1-2', title: 'Item 1.2' },
//     ],
//   },
//   {
//     id: '2',
//     title: 'Item 2',
//     children: [
//       { id: '2-1', title: 'Item 2.1' },
//       {
//         id: '2-2',
//         title: 'Item 2.2',
//         children: [{ id: '2-2-1', title: 'Item 2.2.1' }],
//       },
//     ],
//   },
//   {
//     id: '3',
//     title: 'Item 3',
//     children: [],
//   },
//   {
//     id: '4',
//     title: 'Item 4',
//     children: [],
//   },
// ];


const DragAndDropPage = () => {
  const [tree, setTree] = useState<Item[]>(initialData);
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const activeItem = findItem(tree, String(active.id));
    const overItem = findItem(tree, String(over.id));
    if (!activeItem || !overItem) return;

    if (isDescendant(activeItem, over.id as string)) {
      alert("❌ Cannot drop into a descendant!");
      return;
    }

    const [newTree, removedItem] = removeItem(tree, String(active.id));
    if (!removedItem) return;

    const updatedTree = insertItem(newTree, String(over.id), removedItem);
    setTree(updatedTree);
  };

  return (
    <div style={{ padding: 40 , display: 'flex',}}>
        <div style={{ maxWidth: 300, background: '', padding: 20, borderRadius: 8, boxShadow: '0 0 8px rgba(0,0,0,0.1)', flex:1}}>
         <h2>📋 Instructions</h2>
         <ul style={{ lineHeight: '1.8', fontSize: 20 ,border: '2px solid #444'}}>
           <li>Drag items to reorder</li>
           <li>Drop into other items to nest</li>
           <li>Cannot drop into its own children</li>
           <li>Data updates automatically</li>
           <li>Use mouse/touch to test interactions</li>
         </ul>
       </div>

      <div style={{ padding: 40, backgroundColor: '', borderRadius: 8, boxShadow: '0 0 8px rgba(0,0,0,0.1)', flex:2}}>
      <h2>🧩 Assignment 1: Nested Drag-and-Drop List</h2>
      <DndContext onDragEnd={handleDragEnd} onDragStart={e => setActiveId(String(e.active.id))}>
        {tree.map(item => (
          <NestedItem key={item.id} item={item} onDrop={() => {}} />
        ))}
      </DndContext>
      </div>

      {/* Right: Instructions */}
      <div style={{ maxWidth: 400, background: '', padding: 20, borderRadius: 8, boxShadow: '0 0 8px rgba(0,0,0,0.1)',flex:2,border: '2px solid #444'}}>
         <h2>Features Implemented</h2>
         <ul style={{ lineHeight: '1.8', fontSize: 20 }}>
           <li>✅ Display nested items in tree-like structure</li>
           <li>✅ Drag & drop to reorder at same level</li>
           <li>✅ Move items into another item’s children</li>
           <li>✅ Move items out of a sublist</li>
           <li>✅ Prevent circular references</li>
           <li>✅ Tree data updates on every drop</li>
           <li>✅ React + TypeScript</li>
           <li>✅ Uses <code>@dnd-kit</code></li>
           <li>✅ Centered layout</li>
         </ul>
       </div>
    </div>
  );

};

export default DragAndDropPage;




//   return (
//   <div
//     style={{
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'flex-start',
//       gap: '40px',
//       padding: 40,
//       minHeight: '100vh',
//       backgroundColor: '',
//       maxHeight: '200vh'
//     }}
//   >
//     {/* Left: Features Implemented */}
//     <div style={{ maxWidth: 300, background: '', padding: 20, borderRadius: 8, boxShadow: '0 0 8px rgba(0,0,0,0.1)', flex:1}}>
//       <h2>📋 Instructions</h2>
//       <ul style={{ lineHeight: '1.8', fontSize: 20 }}>
//         <li>Drag items to reorder</li>
//         <li>Drop into other items to nest</li>
//         <li>Cannot drop into its own children</li>
//         <li>Data updates automatically</li>
//         <li>Use mouse/touch to test interactions</li>
//       </ul>
//     </div>
//     {/* Center: Drag-and-Drop Component */}
//     <div style={{ padding: 20, backgroundColor: '', borderRadius: 8, boxShadow: '0 0 8px rgba(0,0,0,0.1)', flex:1}}>
//       <h2>🧩 Nested Drag-and-Drop List</h2>
//       <DndContext onDragEnd={handleDragEnd} onDragStart={e => setActiveId(String(e.active.id))}>
//         {tree.map(item => (
//           <NestedItem key={item.id} item={item} onDrop={() => {}} />
//         ))}
//       </DndContext>
//     </div>


//   </div>
// );


