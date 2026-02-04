'use client';

import ReactECharts from 'echarts-for-react';

export default function ChartA() {
  const option = {
    title: {
      text: 'Line Chart',
      textStyle: { color: '#fff' },
    },
    tooltip: {},
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      axisLabel: { color: '#fff' },
    },
    yAxis: {
      axisLabel: { color: '#fff' },
    },
    series: [
      {
        data: [120, 200, 150, 80, 70],
        type: 'line',
        smooth: true,
      },
    ],
  };

  return (
    <div className='chart-wrapper'>
      <ReactECharts option={option} style={{ height: '100%' }} />
    </div>
  );
}
