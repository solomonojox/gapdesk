import { useState } from "react";
import { BrowserRouter, useLocation } from "react-router-dom"
import AllRoute from "./routes/AllRoute"
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

// Define all valid routes in your app
const validRoutes = [
  "/",
  "/dashboard",
  "/login", "/register",
  "/tickets",
  "/tickets/:ticketId",
  "/tickets/create-ticket",
  "/knowledge-base",
  "/knowledge-base/:id",
  "/support-team",
  "/knowledge-base/create-article",
  "/support-team/team-members",
  "/support-team/team-analytics",
  "/support-team/team-members/add-team-member",
  "/call-center",
  "/reports",
  "/settings",
  "/call-center/schedule-callback",
  "/call-center/call",
  "/administration",
  "/support-team/details"
];

const App = () => {
  return (
    <BrowserRouter>
      <AppWapper />
    </BrowserRouter>
  )
}

function AppWapper() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const toggleMobileSidebar = () => setIsMobileSidebarOpen(!isMobileSidebarOpen);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // console.log(isCollapsed)

  const location = useLocation();
  const noLayoutRoutes = ["/register", "/login", "/"];
  const isAuthRoute = noLayoutRoutes.includes(location.pathname);
  const isValidRoute = validRoutes.some(route => {
    const routeRegex = new RegExp("^" + route.replace(/:\w+/g, "[^/]+") + "$");
    return routeRegex.test(location.pathname);
  });

  const shouldShowLayout = !isAuthRoute && isValidRoute;

  return (
    <>
      {shouldShowLayout && (
        <Sidebar
          isMobileSidebarOpen={isMobileSidebarOpen}
          toggleMobileSidebar={toggleMobileSidebar}
          setIsCollapsed={setIsCollapsed}
          isCollapsed={isCollapsed}
        />
      )}
      <div className={`
        transition-all duration-300 ease-in-out 
        ${shouldShowLayout && isCollapsed ? 'lg:ml-20' : shouldShowLayout && !isCollapsed ? 'lg:ml-[16rem]' : ''}
      `}>
        {shouldShowLayout && <div className="sticky top-0"><Topbar toggleMobileSidebar={toggleMobileSidebar} /></div>}
        <div>
          <AllRoute />
        </div>
      </div>
    </>
  );
}

export default App