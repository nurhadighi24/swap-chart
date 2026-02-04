'use client';

import { useEffect, useRef, useState } from 'react';
import { createSwapy } from 'swapy';
import '../globals.css';
import { DynamicChart } from '@/components';

type ChartType = 'line' | 'bar' | 'pie';
type DatasetType = 'sales' | 'traffic' | 'users';

type SlotChart = {
  type: ChartType;
  dataset: DatasetType;
} | null;

export default function Page() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [slots, setSlots] = useState<SlotChart[]>([null, null, null]);

  const [chartType, setChartType] = useState<ChartType>('line');
  const [dataset, setDataset] = useState<DatasetType>('sales');

  useEffect(() => {
    if (!containerRef.current) return;
    const swapy = createSwapy(containerRef.current, { animation: 'spring' });
    return () => swapy.destroy();
  }, []);

  const handleAddChart = () => {
    const emptyIndex = slots.findIndex((s) => s === null);
    if (emptyIndex === -1) return;

    const newSlots = [...slots];
    newSlots[emptyIndex] = {
      type: chartType,
      dataset,
    };

    setSlots(newSlots);
  };

  return (
    <>
      {/* GLOBAL CONTROL */}
      <div className='global-control'>
        <select
          value={chartType}
          onChange={(e) => setChartType(e.target.value as ChartType)}
        >
          <option value='line'>Line Chart</option>
          <option value='bar'>Bar Chart</option>
          <option value='pie'>Pie Chart</option>
        </select>

        <select
          value={dataset}
          onChange={(e) => setDataset(e.target.value as DatasetType)}
        >
          <option value='sales'>Sales</option>
          <option value='traffic'>Traffic</option>
          <option value='users'>Users</option>
        </select>

        <button onClick={handleAddChart}>Add Chart</button>
      </div>

      {/* GRID */}
      <div ref={containerRef} className='dashboard'>
        {slots.map((slot, index) => (
          <div
            key={index}
            data-swapy-slot={`slot-${index + 1}`}
            className={`slot ${index === 2 ? 'slot-full' : ''}`}
          >
            <div data-swapy-item={`item-${index}`} className='card'>
              {slot ? (
                <DynamicChart type={slot.type} datasetKey={slot.dataset} />
              ) : (
                <div className='empty'>Empty Slot</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
