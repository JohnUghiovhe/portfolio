import React from 'react';

const nodes = [
  { x: 92, y: 78, label: 'API', icon: '↗' },
  { x: 246, y: 48, label: 'AUTH', icon: '⌁' },
  { x: 246, y: 142, label: 'QUEUE', icon: '⇄' },
  { x: 398, y: 78, label: 'SERVICE', icon: '◇' },
  { x: 398, y: 176, label: 'WORKER', icon: '↻' },
  { x: 550, y: 112, label: 'DATA', icon: '▤' },
];

export default function BackendArchitecture() {
  return (
    <div className="architecture-panel" role="img" aria-label="Animated illustration showing API requests flowing through authentication, queues, backend services, workers and data storage">
      <div className="architecture-panel-top">
        <span className="architecture-live"><i /> SYSTEM FLOW</span>
        <span className="architecture-caption">REQUEST LIFECYCLE / 01</span>
      </div>
      <svg className="architecture-svg" viewBox="0 0 640 230" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="flow-gradient" x1="70" y1="0" x2="570" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#65E6B4" stopOpacity=".15" />
            <stop offset=".5" stopColor="#65E6B4" />
            <stop offset="1" stopColor="#65E6B4" stopOpacity=".2" />
          </linearGradient>
          <filter id="node-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <path className="architecture-wire" d="M92 78 L246 48 L398 78 L550 112" />
        <path className="architecture-wire architecture-wire-secondary" d="M92 78 L246 142 L398 176 L550 112" />
        <path className="architecture-wire architecture-wire-secondary" d="M246 48 L246 142 M398 78 L398 176" />
        <path className="architecture-flow" d="M92 78 L246 48 L398 78 L550 112" stroke="url(#flow-gradient)" />
        <path className="architecture-flow architecture-flow-delayed" d="M92 78 L246 142 L398 176 L550 112" stroke="url(#flow-gradient)" />
        {nodes.map((node) => (
          <g key={node.label} transform={`translate(${node.x} ${node.y})`}>
            <circle r="25" className="architecture-node-halo" />
            <circle r="20" className="architecture-node" />
            <text textAnchor="middle" dominantBaseline="central" className="architecture-node-icon">{node.icon}</text>
            <text y="39" textAnchor="middle" className="architecture-node-label">{node.label}</text>
          </g>
        ))}
        <circle className="architecture-packet" r="4" />
      </svg>
      <div className="architecture-footer">
        <span>HTTP / EVENTS</span><span>ASYNC PROCESSING</span><span>PERSISTENT DATA</span>
      </div>
    </div>
  );
}
