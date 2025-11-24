import { MessageSquare } from 'lucide-react'
import React from 'react'

const DepartmentWorkload = () => {
  const workload = [
    {
      department: "Technical Support",
      agents: 8,
      active: 23,
      resolvedToday: 12,
      satisfaction: 4.7,
      workloadPercentage: 85
    },
    {
      department: "Customer Success",
      agents: 6,
      active: 18,
      resolvedToday: 15,
      satisfaction: 4.9,
      workloadPercentage: 70
    },
    {
      department: "Billing Support",
      agents: 4,
      active: 8,
      resolvedToday: 6,
      satisfaction: 4.8,
      workloadPercentage: 60
    }
  ];

  return (
    <div className='rounded-lg border p-4 space-y-6'>
      <div>
        <div className="flex gap-4">
          <MessageSquare className='w-6 h-6' />
          <p className="text-lg font-light">Department Workload</p>
        </div>
        <p className="text-xs text-gray-400 mt-1">Average time spent on development tasks.</p>
      </div>

      <div className="space-y-4">
        {workload.length > 0 ? (workload.map((item, index) => (
          <div key={index} className="border rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between">
              <p className="font-medium">{item.department}</p>
              <p className="flex items-center justify-center text-xs px-2 py-0.5 border rounded-full">{item.agents} agents</p>
            </div>
            <div className="flex items-center justify-around">
              <div className="text-center">
                <p className="text-red-600 text-sm">{item.active}</p>
                <p className="text-gray-500 text-xs">Active</p>
              </div>

              <div className="text-center">
                <p className="text-green-600 text-sm">{item.resolvedToday}</p>
                <p className="text-gray-500 text-xs">Resolved Today</p>
              </div>

              <div className="text-center">
                <p className="text-blue-600 text-sm">{item.satisfaction}</p>
                <p className="text-gray-500 text-xs">Satisfaction</p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between w-full text-gray-500 text-xs">
                <p>Workload</p>
                <p>{item.workloadPercentage}%</p>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div className="bg-primary h-2 rounded-full" style={{ width: `${item.workloadPercentage}%` }}></div>
              </div>
            </div>
          </div>
        ))) : (
          <div className="flex items-center justify-center h-48 w-48 rounded-full bg-gray-100 text-sm text-gray-500">
            <p className="font-medium">No data</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DepartmentWorkload