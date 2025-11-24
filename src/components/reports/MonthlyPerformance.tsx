import React, { useEffect, useRef } from 'react';
import * as Chart from 'chart.js';

// Register Chart.js components
Chart.Chart.register(
  Chart.BarElement,
  Chart.CategoryScale,
  Chart.LinearScale,
  Chart.Tooltip,
  Chart.Legend,
  Chart.BarController
);

interface MonthlyPerformanceProps {
  data?: {
    labels: string[];
    received: number[];
    resolved: number[];
  };
}

const MonthlyPerformance: React.FC<MonthlyPerformanceProps> = ({ 
  data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    received: [45, 52, 48, 61, 56, 68],
    resolved: [38, 45, 42, 55, 48, 58]
  }
}) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart.Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    // Destroy existing chart if it exists
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart.Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.labels,
        datasets: [
          {
            label: 'Tickets Received',
            data: data.received,
            backgroundColor: '#3B82F6', // Blue
            borderRadius: 4,
            borderSkipped: false,
          },
          {
            label: 'Tickets Resolved',
            data: data.resolved,
            backgroundColor: '#10B981', // Green
            borderRadius: 4,
            borderSkipped: false,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: false, // Hide legend to match the clean design
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: 'white',
            bodyColor: 'white',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderWidth: 1,
            cornerRadius: 6,
            displayColors: true,
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${context.parsed.y}`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            border: {
              display: false,
            },
            ticks: {
              color: '#6B7280',
              font: {
                size: 12,
              }
            }
          },
          y: {
            beginAtZero: true,
            max: 80,
            grid: {
              color: '#F3F4F6',
            //   drawBorder: false,
            },
            border: {
              display: false,
            },
            ticks: {
              stepSize: 20,
              color: '#6B7280',
              font: {
                size: 12,
              }
            }
          }
        },
        elements: {
          bar: {
            borderRadius: 4,
          }
        },
        layout: {
          padding: {
            top: 20,
            bottom: 10,
            left: 10,
            right: 20
          }
        },
        interaction: {
          intersect: false,
          mode: 'index'
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
        chartInstance.current = null;
      }
    };
  }, [data]);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">
          Monthly Performance
        </h2>
        <p className="text-sm text-gray-500">
          Tickets received vs resolved over time
        </p>
      </div>
      
      <div className="w-full">
        <div className="h-80">
          <canvas 
            ref={chartRef}
            className="max-w-full max-h-full"
          />
        </div>
      </div>

      {/* Custom Legend */}
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span className="text-sm text-gray-600">Tickets Received</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span className="text-sm text-gray-600">Tickets Resolved</span>
        </div>
      </div>
    </div>
  );
};

export default MonthlyPerformance;