import { Target } from 'lucide-react'
import React from 'react'

const TopPerformers = () => {
  const agentPerformance = [
    {
      rank: 1,
      name: "Alice Davis",
      initials: "AD",
      status: "online",
      role: "Senior Agent",
      resolved: 47,
      rating: 4.9,
      avgResponse: "1.2h"
    },
    {
      rank: 2,
      name: "John Doe",
      initials: "JD",
      status: "online",
      role: "Technical Specialist",
      resolved: 42,
      rating: 4.8,
      avgResponse: "1.5h"
    },
    {
      rank: 3,
      name: "Jane Smith",
      initials: "JS",
      status: "busy",
      role: "Customer Success",
      resolved: 38,
      rating: 4.7,
      avgResponse: "2.1h"
    },
    {
      rank: 4,
      name: "Bob Johnson",
      initials: "BJ",
      status: "online",
      role: "Support Agent",
      resolved: 35,
      rating: 4.6,
      avgResponse: "2.3h"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-100 text-green-600";
      case "busy":
        return "bg-yellow-100 text-yellow-600";
      case "offline":
        return "bg-gray-100 text-gray-600";
      case "away":
        return "bg-orange-100 text-orange-600";
      default:
        return "bg-gray-400";
    }
  }

  return (
    <div className="rounded-lg border p-4 space-y-6">
      <div>
        <div className="v flex items-center gap-4">
          <Target className="w-6 h-6 text-gray-600" />
          <p className="text-xl font-light">Top Performers Today</p>
        </div>
        <p className="text-gray-500 text-sm mt-1">
          Agents with highest resolution and customer satisfaction
        </p>
      </div>

      <div className="space-y-4 mt-4">
        {agentPerformance.length > 0 ? (
          agentPerformance.map((agent, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg p-4 border">
              <div className="flex items-center gap-3">
                <p className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-xs text-blue-600">
                  #1
                </p>
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-100 text-sm text-gray-600">
                  {agent.initials}
                </div>
                <div>
                  <p className="font-medium">{agent.name}</p>
                  <p className="text-xs text-gray-500">{agent.role}</p>
                </div>
                <p
                  className={`border py-0.5 px-3 text-xs ${getStatusColor(
                    agent.status
                  )} rounded-full flex items-centerjustify-center`}
                >
                  {agent.status}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-center text-gray-500">
                  <p className="font-medium">{agent.resolved}</p>
                  <p className="text-xs">Resolved</p>
                </div>
                <div className="text-center text-gray-500">
                  <p className="font-medium">{agent.rating}</p>
                  <p className="text-xs">Rating</p>
                </div>
                <div className="text-center text-gray-500">
                  <p className="font-medium">{agent.avgResponse}</p>
                  <p className="text-xs text-gray-500">Avg Response</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex items-center justify-center h-48 w-48 rounded-full bg-gray-100 text-sm text-gray-500">
            <p className="font-medium">No data</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TopPerformers