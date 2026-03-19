import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import AppLayout from "./components/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import AcademicsPage from "./pages/AcademicsPage";
import AttendancePage from "./pages/AttendancePage";
import HomeworkPage from "./pages/HomeworkPage";
import CommunicationPage from "./pages/CommunicationPage";
import FeesPage from "./pages/FeesPage";
import TransportPage from "./pages/TransportPage";
import BehaviorPage from "./pages/BehaviorPage";
import SupportPage from "./pages/SupportPage";
import EventsPage from "./pages/EventsPage";
import NotFound from "./pages/NotFound";
import { ChildProvider } from "./context/ChildContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ChildProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/academics" element={<AcademicsPage />} />
              <Route path="/attendance" element={<AttendancePage />} />
              <Route path="/homework" element={<HomeworkPage />} />
              <Route path="/communication" element={<CommunicationPage />} />
              <Route path="/fees" element={<FeesPage />} />
              <Route path="/transport" element={<TransportPage />} />
              <Route path="/behavior" element={<BehaviorPage />} />
              <Route path="/support" element={<SupportPage />} />
              <Route path="/events" element={<EventsPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ChildProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

