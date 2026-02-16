import React, { useState } from 'react';
import { Project } from '../types';

interface ProgressChartProps {
  history: Project[];
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ history }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Take last 10 completed projects that have ratings
  const data = history
    .filter(p => p.rating !== undefined)
    .sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))
    .slice(-10);

  if (data.length < 2) {
    return (
        <div className="h-48 flex flex-col items-center justify-center bg-slate-800/50 rounded-2xl border border-slate-700 border-dashed text-slate-500 text-sm p-4">
            <span className="text-lg mb-2">📉</span>
            Complete at least 2 challenges to unlock your skill graph.
        </div>
    );
  }

  const width = 100; 
  const height = 50;
  const paddingX = 5;
  const paddingY = 10;
  const graphWidth = width - paddingX * 2;
  const graphHeight = height - paddingY * 2;

  // Helper to get coordinates
  const getCoord = (index: number, rating: number) => {
    const x = paddingX + (index / (data.length - 1)) * graphWidth;
    const y = height - paddingY - (rating / 10) * graphHeight;
    return { x, y };
  };

  // Generate Smooth Path (Catmull-Rom like quadratic curves)
  let pathD = `M ${getCoord(0, data[0].rating || 0).x} ${getCoord(0, data[0].rating || 0).y}`;
  
  for (let i = 0; i < data.length - 1; i++) {
    const curr = getCoord(i, data[i].rating || 0);
    const next = getCoord(i + 1, data[i + 1].rating || 0);
    
    // Control points for smooth curve
    const cp1x = curr.x + (next.x - curr.x) / 2;
    const cp1y = curr.y;
    const cp2x = curr.x + (next.x - curr.x) / 2;
    const cp2y = next.y;

    pathD += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`;
  }

  // Close the path for the gradient fill
  const fillPathD = `${pathD} L ${width - paddingX} ${height} L ${paddingX} ${height} Z`;

  return (
    <div className="w-full bg-slate-800 border border-slate-700 rounded-3xl p-6 shadow-2xl overflow-hidden relative">
        <div className="flex justify-between items-end mb-6">
            <div>
                <h3 className="text-white font-bold text-lg">Skill Velocity</h3>
                <p className="text-slate-400 text-sm">Last {data.length} projects</p>
            </div>
            <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-500"></span>
                <span className="text-xs text-slate-400">Rating</span>
            </div>
        </div>

        <div className="relative w-full aspect-[2/1] md:aspect-[3/1]">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
                <defs>
                    <linearGradient id="gradientFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Grid Lines */}
                {[0, 2.5, 5, 7.5, 10].map((val) => {
                    const y = height - paddingY - (val / 10) * graphHeight;
                    return (
                        <g key={val}>
                            <line x1={paddingX} y1={y} x2={width - paddingX} y2={y} stroke="#334155" strokeWidth="0.1" strokeDasharray="1" />
                        </g>
                    )
                })}

                {/* Fill Area */}
                <path d={fillPathD} fill="url(#gradientFill)" />

                {/* The Line */}
                <path d={pathD} fill="none" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-lg" />

                {/* Interactive Dots */}
                {data.map((d, i) => {
                    const { x, y } = getCoord(i, d.rating || 0);
                    const isHovered = hoveredIndex === i;

                    return (
                        <g 
                            key={d.id} 
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            style={{ cursor: 'pointer' }}
                        >
                            {/* Invisible larger hit area */}
                            <circle cx={x} cy={y} r="4" fill="transparent" />
                            
                            {/* Visible Dot */}
                            <circle 
                                cx={x} cy={y} r={isHovered ? 2 : 1.5} 
                                fill="#fff" stroke="#6366f1" strokeWidth="0.5" 
                                className="transition-all duration-200"
                            />
                            
                            {/* Tooltip */}
                            <g 
                                style={{ 
                                    opacity: isHovered ? 1 : 0, 
                                    transform: `translate(${x}px, ${y - 5}px)`,
                                    transition: 'all 0.2s ease',
                                    pointerEvents: 'none'
                                }}
                            >
                                <rect x="-12" y="-8" width="24" height="6" rx="1" fill="#1e293b" stroke="#475569" strokeWidth="0.2" />
                                <text x="0" y="-4" fontSize="3" fill="white" textAnchor="middle" fontWeight="bold">
                                    {d.rating}
                                </text>
                            </g>
                        </g>
                    );
                })}
            </svg>
            
            {/* Axis Labels */}
            <div className="absolute top-0 bottom-0 left-0 w-full pointer-events-none">
                 <div className="absolute top-0 left-0 text-[10px] text-slate-500">10.0</div>
                 <div className="absolute bottom-6 left-0 text-[10px] text-slate-500">0.0</div>
            </div>
        </div>
    </div>
  );
};
