import React, { useEffect, useRef } from 'react';
import * as Chart from 'chart.js';

// Register Chart.js components
Chart.Chart.register(
  Chart.ArcElement,
  Chart.Tooltip,
  Chart.Legend,
  Chart.PieController
);

interface WebRequestsCallLogsProps {
  data?: {
    labels: string[];
    values: number[];
    colors: string[];
  };
}

const TicketStatusDistribution: React.FC<WebRequestsCallLogsProps> = ({ 
  data = {
    labels: ['Resolved', 'In Progress', 'Pending'],
    values: [65, 25, 10],
    colors: ['#22C55E', '#FF8A00', '#EF4444']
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
          backgroundColor: data.colors,
          borderWidth: 0,
          hoverBorderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: false, // Hide default legend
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

  const getLabelColor = (index: number) => {
    return data.colors[index];
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">
          Ticket Status Distribution
        </h2>
        <p className="text-sm text-gray-500">
          Current ticket status breakdown
        </p>
      </div>
      
      <div className="relative flex justify-center">
        <div className="w-80 h-80 relative">
          <canvas 
            ref={chartRef}
            className="max-w-full max-h-full"
          />
          
          {/* Custom Labels - Outside the pie */}
          <div className="absolute inset-0 pointer-events-none" style={{ width: '120%', height: '120%', top: '-10%', left: '-10%' }}>
            {/* Resolved Label - Top */}
            <div 
              className="absolute text-sm font-medium"
              style={{
                top: '5%',
                left: '50%',
                transform: 'translateX(-50%)',
                color: getLabelColor(0)
              }}
            >
              Resolved 65%
            </div>
            
            {/* In Progress Label - Bottom Left */}
            <div 
              className="absolute text-sm font-medium"
              style={{
                bottom: '5%',
                left: '15%',
                color: getLabelColor(1)
              }}
            >
              In Progress 25%
            </div>
            
            {/* Pending Label - Right */}
            <div 
              className="absolute text-sm font-medium"
              style={{
                top: '45%',
                right: '2%',
                transform: 'translateY(-50%)',
                color: getLabelColor(2)
              }}
            >
              Pending 10%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketStatusDistribution;