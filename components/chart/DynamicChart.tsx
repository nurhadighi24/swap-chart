'use client';

import ReactECharts from 'echarts-for-react';
import { datasets } from '@/data/chartData';

type Props = {
  type: 'line' | 'bar' | 'pie';
  datasetKey: keyof typeof datasets;
};

export default function DynamicChart({ type, datasetKey }: Props) {
  const data = datasets[datasetKey];

  const option =
    type === 'pie'
      ? {
          title: { text: data.label, textStyle: { color: '#fff' } },
          series: [
            {
              type: 'pie',
              radius: '60%',
              data: data.x.map((name, i) => ({
                name,
                value: data.y[i],
              })),
            },
          ],
        }
      : {
          title: { text: data.label, textStyle: { color: '#fff' } },
          tooltip: {},
          xAxis: {
            type: 'category',
            data: data.x,
            axisLabel: { color: '#fff' },
          },
          yAxis: { axisLabel: { color: '#fff' } },
          series: [
            {
              type,
              data: data.y,
              smooth: type === 'line',
            },
          ],
        };

  return (
    <div className='chart-wrapper'>
      <ReactECharts option={option} style={{ height: '100%' }} />
    </div>
  );
}
