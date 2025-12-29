import { Navigate, Route, Routes } from 'react-router-dom';
import Login from '../pages/Auth/Login';
import Signup from '../pages/Auth/Signup';
import Dashboard from '../pages/Dashboard';
import Tickets from '../pages/Tickets';
import Conversation from '../components/Tickets/Conversation';
import KnowledgeBase from '../pages/KnowledgeBase';
import SupportTeam from '../pages/SupportTeam';
import ViewArticle from '../components/KnowledgeBase/ViewArticle';
import CreateNewArticle from '../components/KnowledgeBase/CreateNewArticle';
import ViewTeamMembers from '../components/SupportTeam/ViewTeamMembers';
import ViewTeamAnalytics from '../components/SupportTeam/ViewTeamAnalytics';
import AddTeamMembers from '../components/SupportTeam/AddTeamMembers';
import CallCenter from '../pages/CallCenter';
import Reports from '../pages/Reports';
import Settings from '../pages/Settings';
import ScheduleCallBack from '../components/CallCenter/ScheduleCallBack';
import ActiveCalls from '../components/CallCenter/ActiveCalls';
import Administration from '../pages/Administration';
import CreateNewTicket from '../components/Tickets/CreateNewTicket';
import ChooseAccount from '../pages/ChooseAccount';
import ConfirmEmail from '../pages/Auth/ConfirmEmail';
import ForgotPassword from '../pages/Auth/ForgotPassword';
import ResetPassword from '../pages/Auth/ResetPassword';
import AddNewUserPassword from '../pages/Auth/AddNewUserPassword';
import SupportTeamComponent from '../pages/SupportTeamComponent';
// import ChatComponent from '../components/ChatComponent';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('gapdesk_token');
  return token ? children : <Navigate to="/login" replace />;
};

const AllRoute = () => {
  return (
    <Routes>
      <Route path="*" element={<h1>404</h1>} />
      {/* <Route path="/" element={<ChooseAccount />} /> */}
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/verify-account" element={<ConfirmEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/add-password" element={<AddNewUserPassword />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/tickets" element={<ProtectedRoute><Tickets /></ProtectedRoute>} />
      <Route path="/tickets/:ticketId" element={<ProtectedRoute><Conversation /></ProtectedRoute>} />
      <Route path="/tickets/create-ticket" element={<ProtectedRoute><CreateNewTicket /></ProtectedRoute>} />

      <Route path="/knowledge-base" element={<ProtectedRoute><KnowledgeBase /></ProtectedRoute>} />
      <Route path="/knowledge-base/:id" element={<ProtectedRoute><ViewArticle /></ProtectedRoute>} />
      <Route path="/knowledge-base/create-article" element={<ProtectedRoute><CreateNewArticle /></ProtectedRoute>} />

      <Route path="/support-team" element={<ProtectedRoute><SupportTeamComponent /></ProtectedRoute>} />
      <Route path="/support-team/details" element={<ProtectedRoute><SupportTeam /></ProtectedRoute>} />
      <Route path="/support-team/team-members" element={<ProtectedRoute><ViewTeamMembers /></ProtectedRoute>} />
      <Route path="/support-team/team-members/add-team-member" element={<ProtectedRoute><AddTeamMembers /></ProtectedRoute>} />
      <Route path="/support-team/team-analytics" element={<ProtectedRoute><ViewTeamAnalytics /></ProtectedRoute>} />

      <Route path="/call-center" element={<ProtectedRoute><CallCenter /></ProtectedRoute>} />
      <Route path="/call-center/call" element={<ProtectedRoute><ActiveCalls /></ProtectedRoute>} />
      <Route path="/call-center/schedule-callback" element={<ProtectedRoute><ScheduleCallBack /></ProtectedRoute>} />

      <Route path="/administration" element={<ProtectedRoute><Administration /></ProtectedRoute>} />

      <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      {/* <Route path="/chat" element={<ProtectedRoute><ChatComponent /></ProtectedRoute>} /> */}
    </Routes>
  );
};

export default AllRoute;