"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  CalendarDays,
  Target,
  Clock,
  Users,
  FileText,
  DollarSign,
  BookOpen,
  BarChart3,
  UserCheck,
  Briefcase,
  LogOut,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";

const employeeMenuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/employee" },
  { icon: CalendarDays, label: "Leave Requests", href: "/dashboard/employee/leaves" },
  { icon: Target, label: "My Goals", href: "/dashboard/employee/goals" },
  { icon: Clock, label: "Attendance", href: "/dashboard/employee/attendance" },
  { icon: FileText, label: "Documents", href: "/dashboard/employee/documents" },
  { icon: DollarSign, label: "Payroll", href: "/dashboard/employee/payroll" },
  { icon: BookOpen, label: "Learning", href: "/dashboard/employee/learning" },
];

const managerMenuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/manager" },
  { icon: Users, label: "My Team", href: "/dashboard/manager/team" },
  { icon: UserCheck, label: "Approvals", href: "/dashboard/manager/approvals" },
  { icon: Target, label: "Team Goals", href: "/dashboard/manager/goals" },
  { icon: Clock, label: "Attendance", href: "/dashboard/manager/attendance" },
  { icon: BarChart3, label: "Performance", href: "/dashboard/manager/performance" },
  { icon: CalendarDays, label: "Calendar", href: "/dashboard/manager/calendar" },
];

const hrMenuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/hr" },
  { icon: Users, label: "Employees", href: "/dashboard/hr/employees" },
  { icon: UserCheck, label: "Approvals", href: "/dashboard/hr/approvals" },
  { icon: Briefcase, label: "Recruitment", href: "/dashboard/hr/recruitment" },
  { icon: Clock, label: "Attendance", href: "/dashboard/hr/attendance" },
  { icon: DollarSign, label: "Payroll", href: "/dashboard/hr/payroll" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/hr/analytics" },
  { icon: FileText, label: "Reports", href: "/dashboard/hr/reports" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isExpanded, setIsExpanded] = useState(false);

  const getMenuItems = () => {
    if (!user) return [];
    
    switch (user.role) {
      case 'HR':
      case 'ADMIN':
        return hrMenuItems;
      case 'MANAGER':
        return managerMenuItems;
      default:
        return employeeMenuItems;
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-gradient-to-b from-[#1F2937] to-[#111827] text-white transition-all duration-500 ease-out",
        isExpanded ? "w-64" : "w-20"
      )}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      {/* Curved Top-Right Edge - More prominent */}
      <div className={cn(
        "absolute -right-8 top-0 h-32 w-8 overflow-hidden pointer-events-none transition-all duration-500",
        isExpanded ? "opacity-100" : "opacity-80"
      )}>
        <div className="h-full w-16 rounded-bl-[4rem] bg-[#FAF8F5]"></div>
      </div>
      
      {/* Curved Bottom-Right Edge */}
      <div className={cn(
        "absolute -right-8 bottom-0 h-32 w-8 overflow-hidden pointer-events-none transition-all duration-500",
        isExpanded ? "opacity-100" : "opacity-80"
      )}>
        <div className="h-full w-16 rounded-tl-[4rem] bg-[#FAF8F5]"></div>
      </div>
      
      {/* Animated gradient overlay on expand */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transition-opacity duration-700",
        isExpanded ? "opacity-0" : "opacity-0"
      )}></div>

      <div className="flex h-full flex-col">
        {/* Logo/Brand */}
        <div className={cn(
          "flex items-center border-b border-gray-700 transition-all duration-500 ease-out",
          isExpanded ? "gap-3 p-6" : "justify-center p-4"
        )}>
          <div className={cn(
            "rounded-lg bg-gradient-to-br from-[#FF6F3C] to-[#FF8C61] p-2.5 transition-transform duration-300",
            isExpanded && "scale-100",
            !isExpanded && "scale-110"
          )}>
            <Building2 className="h-6 w-6 text-white" />
          </div>
          <div className={cn(
            "overflow-hidden transition-all duration-500 ease-out",
            isExpanded ? "w-32 opacity-100" : "w-0 opacity-0"
          )}>
            <h1 className="text-lg font-bold whitespace-nowrap">CoreShift</h1>
            <p className="text-xs text-gray-400 whitespace-nowrap">HRMS</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className={cn(
          "flex-1 space-y-2 py-6 transition-all duration-500 ease-out",
          isExpanded ? "px-3" : "px-2"
        )}>
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  transitionDelay: isExpanded ? `${index * 30}ms` : '0ms'
                }}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl text-sm font-medium transition-all duration-300 ease-out",
                  isActive
                    ? "bg-gradient-to-r from-[#FF6F3C] to-[#FF8C61] text-white scale-105"
                    : "text-gray-300 hover:bg-[#374151] hover:text-white hover:scale-105",
                  isExpanded ? "px-4 py-3" : "justify-center px-3 py-3"
                )}
              >
                <Icon className={cn(
                  "h-5 w-5 transition-all duration-300 ease-out",
                  "group-hover:scale-125 group-hover:rotate-3"
                )} />
                <span className={cn(
                  "transition-all duration-500 ease-out whitespace-nowrap",
                  isExpanded ? "w-auto opacity-100 translate-x-0" : "w-0 opacity-0 -translate-x-4 overflow-hidden"
                )}>
                  {item.label}
                </span>
                
                {/* Tooltip for collapsed state */}
                {!isExpanded && (
                  <div className="absolute left-full ml-3 hidden group-hover:block z-50 animate-in fade-in slide-in-from-left-2 duration-200">
                    <div className="rounded-lg bg-gray-900 px-3 py-2 text-xs font-medium text-white shadow-xl whitespace-nowrap border border-gray-700">
                      {item.label}
                      <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Info & Logout */}
        <div className={cn(
          "border-t border-gray-700 transition-all duration-500 ease-out",
          isExpanded ? "p-4" : "p-2"
        )}>
          {user && (
            <div className={cn(
              "mb-3 px-2 transition-all duration-500 ease-out overflow-hidden",
              isExpanded ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
            )}>
              <p className="text-sm font-medium truncate whitespace-nowrap">{user.firstName} {user.lastName}</p>
              <p className="text-xs text-gray-400 whitespace-nowrap">{user.role}</p>
            </div>
          )}
          <Button
            variant="ghost"
            onClick={logout}
            className={cn(
              "group relative w-full gap-3 rounded-xl transition-all duration-300 ease-out",
              "hover:bg-red-500/10 hover:text-red-400 hover:scale-105",
              isExpanded ? "justify-start text-gray-300" : "justify-center px-2 text-[#FF6F3C]"
            )}
          >
            <LogOut className={cn(
              "h-5 w-5 transition-all duration-300 ease-out",
              "group-hover:scale-125 group-hover:rotate-12",
              isExpanded && "text-red-400"
            )} />
            <span className={cn(
              "font-medium transition-all duration-500 ease-out whitespace-nowrap",
              isExpanded ? "w-auto opacity-100 translate-x-0" : "w-0 opacity-0 -translate-x-4 overflow-hidden"
            )}>
              Logout
            </span>
            
            {/* Tooltip for collapsed state */}
            {!isExpanded && (
              <div className="absolute left-full ml-3 hidden group-hover:block z-50 animate-in fade-in slide-in-from-left-2 duration-200">
                <div className="rounded-lg bg-gray-900 px-3 py-2 text-xs font-medium text-white shadow-xl whitespace-nowrap border border-gray-700">
                  Logout
                  <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
                </div>
              </div>
            )}
          </Button>
        </div>
      </div>
    </aside>
  );
}

