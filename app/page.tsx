'use client';

import { useEffect, useRef, useState } from 'react';
import { createSwapy } from 'swapy';
import './globals.css';
import { DynamicChart } from '@/components';

type ChartType = 'line' | 'bar' | 'pie';
type DatasetType = 'sales' | 'traffic' | 'users';

type SlotChart = {
  type: ChartType;
  dataset: DatasetType;
} | null;

type Mode = 'slot' | 'builder';

export default function Page() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  /* MODE */
  const [mode, setMode] = useState<Mode>('builder');

  /* BUILDER MODE (GLOBAL) */
  const [slots, setSlots] = useState<SlotChart[]>([null, null, null]);
  const [chartType, setChartType] = useState<ChartType>('line');
  const [dataset, setDataset] = useState<DatasetType>('sales');

  /* SLOT MODE (PER SLOT) */
  const [slotConfig, setSlotConfig] = useState<
    { type: ChartType; dataset: DatasetType; active: boolean }[]
  >([
    { type: 'line', dataset: 'sales', active: false },
    { type: 'bar', dataset: 'traffic', active: false },
    { type: 'pie', dataset: 'users', active: false },
  ]);

  useEffect(() => {
    if (!containerRef.current) return;
    const swapy = createSwapy(containerRef.current, { animation: 'spring' });
    return () => swapy.destroy();
  }, []);

  /* BUILDER ADD */
  const handleAddChart = () => {
    const emptyIndex = slots.findIndex((s) => s === null);
    if (emptyIndex === -1) return;

    const next = [...slots];
    next[emptyIndex] = { type: chartType, dataset };
    setSlots(next);
  };

  return (
    <>
      {/* MODE SWITCH */}
      <div className='mode-switch'>
        <button
          className={mode === 'builder' ? 'active' : ''}
          onClick={() => setMode('builder')}
        >
          Builder Mode
        </button>
        <button
          className={mode === 'slot' ? 'active' : ''}
          onClick={() => setMode('slot')}
        >
          Slot Mode
        </button>
      </div>

      {/* GLOBAL CONTROL (BUILDER MODE ONLY) */}
      {mode === 'builder' && (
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
      )}

      {/* GRID */}
      <div ref={containerRef} className='dashboard'>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            data-swapy-slot={`slot-${i + 1}`}
            className={`slot ${i === 2 ? 'slot-full' : ''}`}
          >
            <div data-swapy-item={`item-${i}`} className='card'>
              {mode === 'builder' ? (
                slots[i] ? (
                  <DynamicChart
                    type={slots[i]!.type}
                    datasetKey={slots[i]!.dataset}
                  />
                ) : (
                  <div className='empty'>Empty Slot</div>
                )
              ) : (
                <>
                  {!slotConfig[i].active ? (
                    <div className='empty'>
                      <select
                        value={slotConfig[i].type}
                        onChange={(e) => {
                          const next = [...slotConfig];
                          next[i].type = e.target.value as ChartType;
                          setSlotConfig(next);
                        }}
                      >
                        <option value='line'>Line</option>
                        <option value='bar'>Bar</option>
                        <option value='pie'>Pie</option>
                      </select>

                      <select
                        value={slotConfig[i].dataset}
                        onChange={(e) => {
                          const next = [...slotConfig];
                          next[i].dataset = e.target.value as DatasetType;
                          setSlotConfig(next);
                        }}
                      >
                        <option value='sales'>Sales</option>
                        <option value='traffic'>Traffic</option>
                        <option value='users'>Users</option>
                      </select>

                      <button
                        onClick={() => {
                          const next = [...slotConfig];
                          next[i].active = true;
                          setSlotConfig(next);
                        }}
                      >
                        Add Chart
                      </button>
                    </div>
                  ) : (
                    <DynamicChart
                      type={slotConfig[i].type}
                      datasetKey={slotConfig[i].dataset}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
