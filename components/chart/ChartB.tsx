'use client';

import ReactECharts from 'echarts-for-react';

export default function ChartB() {
  const option = {
    title: {
      text: 'Bar Chart',
      textStyle: { color: '#fff' },
    },
    tooltip: {},
    xAxis: {
      data: ['A', 'B', 'C', 'D'],
      axisLabel: { color: '#fff' },
    },
    yAxis: {
      axisLabel: { color: '#fff' },
    },
    series: [
      {
        data: [23, 45, 76, 12],
        type: 'bar',
      },
    ],
  };

  return (
    <div className='chart-wrapper'>
      <ReactECharts option={option} style={{ height: '100%' }} />
    </div>
  );
}
