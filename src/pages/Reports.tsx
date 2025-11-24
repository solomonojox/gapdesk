import React from 'react'
import HeadOfOfficeCases from '../components/reports/HeadOfOfficeCases'
import TicketStatusDistribution from '../components/reports/TicketStatusDistribution'
import MonthlyPerformance from '../components/reports/MonthlyPerformance'
import ServiceRequests from '../components/reports/ServiceRequests'

const Reports = () => {
  return (
    <div className="p-4 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <HeadOfOfficeCases />
        <HeadOfOfficeCases />
        <TicketStatusDistribution />
        <MonthlyPerformance />
      </div>

      <div>
        <ServiceRequests />
      </div>
    </div>
  )
}

export default Reports