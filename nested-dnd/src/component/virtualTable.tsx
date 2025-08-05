import React, { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import './VirtualTable.css';

type Props = {
  data: string[][];
};

const VirtualTable: React.FC<Props> = ({ data }) => {
  const outerRef = useRef<HTMLDivElement>(null);

  const rowHeight = 40;
  const colWidth = 120;
  const rowCount = data.length;
  const colCount = data[0]?.length || 0;

  const rowVirtualizer = useVirtualizer({
    count: rowCount,
    getScrollElement: () => outerRef.current,
    estimateSize: () => rowHeight,
    overscan: 5,
  });

  const virtualRows = rowVirtualizer.getVirtualItems();

//   const getCellClass = (colIndex: number, totalCols: number) => {
//   if (colIndex < 2) return 'frozen-left';
//   if (colIndex >= totalCols - 2) return 'frozen-right';
//   return '';
// }

  return (
    <div className="table-outer">
      <div className="table-scroll" ref={outerRef}>
        <div
          className="table-inner"
          // style={{
          //   width: colCount * colWidth,
          //   height: rowVirtualizer.getTotalSize(),
          // }}
          style={{
            //  width: `${colCount * colWidth}px`, // force full width
             height: `${rowVirtualizer.getTotalSize()}px`,
               }}

        >
          {/* Header */}

          {/* <div className="table-header">
            {Array.from({ length: colCount }).map((_, colIndex) => {
              const isLeft = colIndex < 2;
              const isRight = colIndex >= colCount - 2;
              const style: React.CSSProperties = {};

              if (isLeft) style.left = colIndex * colWidth;
              if (isRight) style.right = (colCount - colIndex - 1) * colWidth;

              return (
                <div
                  key={colIndex}
                  className={`table-cell header-cell ${isLeft ? 'sticky-left' : ''} ${isRight ? 'sticky-right' : ''}`}
                  style={style}
                >
                  Column {colIndex + 1}
                </div>
              );
            })}
          </div> */}
          

          {/* Rows */}


          {virtualRows.map((virtualRow) => {
            const row = data[virtualRow.index];
            return (
              <div
                key={virtualRow.index}
                className="table-row"
                style={{ transform: `translateY(${virtualRow.start}px)` }}
               >
                {row.map((cell, colIndex) => {
                  const isLeft = colIndex < 2;
                  const isRight = colIndex >= colCount - 2;
                  
                  const style: React.CSSProperties = {};

                  if (isLeft) style.left = colIndex * colWidth;
                  if (isRight) style.right = (colCount - colIndex - 1) * colWidth;


                  console.log('style', style, 'colIndex', colIndex, 'colWidth', colWidth , 'colCount', colCount);

                  return (
                    <div
                      key={colIndex}
                      className={`table-cell ${isLeft ? 'sticky-left' : ''} ${isRight ? 'sticky-right' : ''}`}
                      style={style}
                    >
                      {cell}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VirtualTable;
