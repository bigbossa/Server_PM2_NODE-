import React, { useMemo } from 'react';

interface PileGraphProps {
  x: number;
  y: number;
}

export const PileGraph: React.FC<PileGraphProps> = ({ x, y }) => {
  // Constants calibrated to the specific image provided
  // The image is a grid from 0 to 10 on both axes.
  // We need to map the input values (0-10) to CSS percentages relative to the image container.
  
  // Calibration based on visual inspection of the interaction diagram
  // Origin (0,0) is at bottom-left corner of the grid area.
  
  const GRID_LEFT_EDGE_PCT = 8.7;   // Distance from left edge of image to X=0 line
  const GRID_RIGHT_EDGE_PCT = 97.3; // Distance from left edge of image to X=10 line
  
  const GRID_BOTTOM_EDGE_PCT = 10.0; // Distance from bottom edge of image to Y=0 line
  const GRID_TOP_EDGE_PCT = 97.3;   // Distance from bottom edge of image to Y=10 line

  const calculatePosition = (inputValue: number, maxVal: number, startPct: number, endPct: number) => {
    // Clamp values to graph limits for visual sanity (points can go off graph but we handle that with overflow)
    // Actually, allowing off-graph plotting shows the user they are out of bounds, which is useful.
    
    const percentageOfRange = inputValue / maxVal;
    const totalCssWidth = endPct - startPct;
    const position = startPct + (percentageOfRange * totalCssWidth);
    
    return position;
  };
  
  // Calculate grid line positions (for drawing the grid)
  const calculateGridPosition = (inputValue: number, maxVal: number, startPct: number, endPct: number) => {
    return calculatePosition(inputValue, maxVal, startPct, endPct);
  };
  
  // Pre-calculate all grid line positions
  const gridXPositions = Array.from({ length: 11 }, (_, i) => 
    calculateGridPosition(i, 10, GRID_LEFT_EDGE_PCT, GRID_RIGHT_EDGE_PCT)
  );
  const gridYPositions = Array.from({ length: 11 }, (_, i) => 
    calculateGridPosition(i, 10, GRID_BOTTOM_EDGE_PCT, GRID_TOP_EDGE_PCT)
  );

  // Calculate point position - use exact grid line positions
  const leftPos = gridXPositions[Math.min(x, 10)] + 0.2;
  const bottomPos = gridYPositions[Math.min(y, 10)] - 2.7;

  const isOutOfBounds = x < 0 || x > 10 || y < 0 || y > 10;

  return (
    <div className="relative w-full max-w-[600px] select-none group">
      {/* The Chart Image */}
      <img 
        src="\img\3M\3M-1_30.jpg" 
        alt="Pile Interaction Diagram" 
        className="w-full h-auto object-contain block pointer-events-none"
      />

      {/* Grid overlay - Shows calibration boundaries */}
      <div className="absolute border-4  opacity-80 pointer-events-none z-20" 
        style={{ 
          left: `${GRID_LEFT_EDGE_PCT}%`, 
          right: `${100-GRID_RIGHT_EDGE_PCT}%`, 
          bottom: `${GRID_BOTTOM_EDGE_PCT}%`, 
          top: `${100-GRID_TOP_EDGE_PCT}%` 
        }}>
      </div>
      
      {/* 10x10 Grid lines */}
      {gridXPositions.map((pos, i) => (
        <div
          key={`v-grid-${i}`}
          className="absolute w-[1px]  pointer-events-none z-15"
          style={{
            left: `${pos}%`,
            bottom: `${GRID_BOTTOM_EDGE_PCT}%`,
            height: `${GRID_TOP_EDGE_PCT - GRID_BOTTOM_EDGE_PCT}%`
          }}
        />
      ))}
      
      {gridYPositions.map((pos, i) => (
        <div
          key={`h-grid-${i}`}
          className="absolute h-[1px]  pointer-events-none z-15"
          style={{
            left: `${GRID_LEFT_EDGE_PCT}%`,
            bottom: `${pos}%`,
            width: `${GRID_RIGHT_EDGE_PCT - GRID_LEFT_EDGE_PCT}%`
          }}
        />
      ))}

      {/* The Plotted Point */}
      <div 
        className="absolute w-4 h-4 bg-red-600 border-2 border-white rounded-full shadow-md transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out z-10 flex items-center justify-center"
        style={{ 
          left: `${leftPos}%`, 
          bottom: `${bottomPos}%` 
        }}
      >
        <div className="w-1 h-1 bg-white rounded-full opacity-50"></div>
        
        {/* Tooltip on hover of the point */}
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
            X: {x}, Y: {y}
        </div>
      </div>

      {/* Crosshairs lines (optional visual aid) */}
      {/* <div 
        className="absolute bg-red-500/30 pointer-events-none transition-all duration-300"
        style={{
            left: `calc(${GRID_LEFT_EDGE_PCT}% + 0px)`,
            bottom: `${bottomPos}%`,
            width: `${leftPos - GRID_LEFT_EDGE_PCT}%`,
            height: '1px',
            opacity: isOutOfBounds ? 0 : 1
        }}
      />
      <div 
        className="absolute bg-red-500/30 pointer-events-none transition-all duration-300"
        style={{
            left: `${leftPos}%`,
            bottom: `calc(${GRID_BOTTOM_EDGE_PCT}% + 10px)`,
            height: `${bottomPos - GRID_BOTTOM_EDGE_PCT}%`,
            width: '1px',
            opacity: isOutOfBounds ? 0 : 1
        }}
      /> */}

      {/* Warning if out of bounds */}
      {isOutOfBounds && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[1px] rounded-lg">
           <div className="bg-white/90 px-4 py-2 rounded text-red-600 font-bold shadow text-sm">
             Out of Graph Bounds
           </div>
        </div>
      )}
    </div>
  );
};