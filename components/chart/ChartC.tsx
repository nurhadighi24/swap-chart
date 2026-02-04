'use client';

import ReactECharts from 'echarts-for-react';

export default function ChartC() {
  const option = {
    title: {
      text: 'Pie Chart',
      left: 'center',
      textStyle: { color: '#fff' },
    },
    tooltip: {
      trigger: 'item',
    },
    series: [
      {
        type: 'pie',
        radius: '60%',
        data: [
          { value: 1048, name: 'Search' },
          { value: 735, name: 'Direct' },
          { value: 580, name: 'Email' },
        ],
      },
    ],
  };

  return (
    <div className='chart-wrapper'>
      <ReactECharts option={option} style={{ height: '100%' }} />
    </div>
  );
}
