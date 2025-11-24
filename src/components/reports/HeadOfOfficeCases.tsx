import React, { useEffect, useRef } from 'react';
import * as Chart from 'chart.js';

// Register Chart.js components
Chart.Chart.register(
  Chart.ArcElement,
  Chart.Tooltip,
  Chart.Legend,
  Chart.PieController
);

interface HeadOfOfficeCasesProps {
  data?: {
    labels: string[];
    values: number[];
  };
}

const HeadOfOfficeCases: React.FC<HeadOfOfficeCasesProps> = ({ 
  data = {
    labels: ['IT Department', 'HR Department', 'Finance Department', 'Operations Department'],
    values: [35, 25, 20, 20]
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
      type: 'pie',
      data: {
        labels: data.labels,
        datasets: [{
          data: data.values,
          backgroundColor: [
            '#8B7EC8', // Purple
            '#FF7A45', // Orange
            '#FFD93D', // Yellow
            '#6BCF7F', // Green
          ],
          borderWidth: 0,
          hoverBorderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: false, // Hide default legend to match the clean design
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
                const label = context.label || '';
                const value = context.parsed;
                const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
                const percentage = Math.round((value / total) * 100);
                return `${label}: ${percentage}%`;
              }
            }
          }
        },
        elements: {
          arc: {
            borderWidth: 0,
          }
        },
        layout: {
          padding: {
            top: 20,
            bottom: 20,
            left: 20,
            right: 20
          }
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
          Head of Office Cases
        </h2>
        <p className="text-sm text-gray-500">
          Distribution by department
        </p>
      </div>
      
      <div className="flex justify-center">
        <div className="w-80 h-80">
          <canvas 
            ref={chartRef}
            className="max-w-full max-h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default HeadOfOfficeCases;