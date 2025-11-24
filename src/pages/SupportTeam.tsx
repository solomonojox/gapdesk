import React from 'react'
import SupportStatCards from '../components/SupportTeam/SupportStatCards'
import ActionBtnCards from '../components/SupportTeam/ActionBtnCards'
import RecentTeamActivity from '../components/SupportTeam/RecentTeamActivity'
import { ChartColumn, Plus, UserPlus, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const SupportTeam = () => {
  const navigate = useNavigate();

  return (
    <div className='space-y-4 p-4 pb-10'>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-3xl font-light">Support Team</p>
          <p className="text-xs text-gray-500">Manage your support team members and track performance.</p>
        </div>
        <button className="flex gap-2 items-center justify-center text-xs bg-primary text-white hover:bg-primaryHover py-2 px-4 rounded-lg" onClick={() => navigate("/support-team/team-members/add-team-member")}>
          <UserPlus className="w-3 h-3" />
          Add Team Member
        </button>
      </div>

      <SupportStatCards />
      <ActionBtnCards />
      <RecentTeamActivity />

      <div className="flex gap-6">
        <button className="flex gap border py-2 px-4 items-center justify-center rounded-lg hover:bg-gray-100" onClick={() => navigate("team-members")}>
          <Users className="w-4 h-4" />
          <p className="text-sm">View All Members</p>
        </button>

        <button className="flex gap border py-2 px-4 items-center justify-center rounded-lg hover:bg-gray-100" onClick={() => navigate("team-analytics")}>
          <ChartColumn className="w-4 h-4" />
          <p className="text-sm">View Analytics</p>
        </button>
      </div>
    </div>
  )
}

export default SupportTeam