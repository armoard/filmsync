import React, { useEffect, useRef } from 'react';

export default function ActivityChart({ months }) {
  const canvas = useRef(null);
  useEffect(() => {
    if (!window.Chart) return;
    const chart = new window.Chart(canvas.current, {
      type: 'bar',
      data: {
        labels: months.map((month) => month.month),
        datasets: [
          {
            label: 'Reviews per Month',
            data: months.map((month) => month.reviewsCount),
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1,
          },
        ],
      },
      options: {
        scales: { y: { beginAtZero: true } },
        plugins: { legend: { display: false } },
      },
    });
    return () => chart.destroy();
  }, [months]);
  return (
    <div id="chart" className="box">
      <h2>Activity</h2>
      <div className="content">
        <canvas ref={canvas} id="activityChart" width="400" height="150" />
      </div>
    </div>
  );
}
