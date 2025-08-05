import { type FC } from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { type Item } from '../types/item';

interface Props {
  item: Item;
  onDrop: (draggedId: string, targetId: string | null) => void;
}

export const NestedItem: FC<Props> = ({ item, onDrop }) => {
  const { setNodeRef: setDragRef, attributes, listeners } = useDraggable({ id: item.id });
  const { setNodeRef: setDropRef, isOver } = useDroppable({ id: item.id });

  return (
    <div
      ref={setDropRef}
      style={{ border: isOver ? '2px solid green' : '1px solid gray', padding: 8, margin: 4 }}
      onDrop={() => onDrop(item.id, null)}
    >
      <div
        ref={setDragRef}
        {...listeners}
        {...attributes}
        style={{ backgroundColor: '#c44f4fff', padding: 6, cursor: 'grab' }}
      >
        {item.title}
      </div>

      <div style={{ paddingLeft: 20 }}>
        {item.children?.map(child => (
          <NestedItem key={child.id} item={child} onDrop={onDrop} />
        ))}
      </div>
    </div>
  );
};
