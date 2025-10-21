"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import { Users, UserCheck, Briefcase, TrendingUp, Clock, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

export default function HRDashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-semibold text-gray-900">
          HR Dashboard
        </h1>
        <p className="text-gray-600 mt-1">Welcome back, {user?.firstName}! Overview of organization metrics</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-none bg-gradient-to-br from-blue-50 to-blue-100 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Employees</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">248</p>
                  <div className="mt-2 flex items-center gap-1 text-xs text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>5% increase this month</span>
                  </div>
                </div>
                <div className="rounded-full bg-blue-500 p-3">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="border-none bg-gradient-to-br from-yellow-50 to-yellow-100 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Approvals</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">18</p>
                  <Badge className="mt-2 bg-yellow-500 hover:bg-yellow-600">Action Required</Badge>
                </div>
                <div className="rounded-full bg-yellow-500 p-3">
                  <UserCheck className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="border-none bg-gradient-to-br from-green-50 to-green-100 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Open Positions</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">12</p>
                  <Badge className="mt-2 bg-green-500 hover:bg-green-600">Hiring</Badge>
                </div>
                <div className="rounded-full bg-green-500 p-3">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-none bg-gradient-to-br from-purple-50 to-purple-100 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Attendance Rate</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">94%</p>
                  <Badge className="mt-2 bg-purple-500 hover:bg-purple-600">Excellent</Badge>
                </div>
                <div className="rounded-full bg-purple-500 p-3">
                  <Clock className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Department Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Engineering</span>
                  <Badge>85</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Sales</span>
                  <Badge>62</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Marketing</span>
                  <Badge>45</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">HR</span>
                  <Badge>18</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Finance</span>
                  <Badge>38</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="border-b pb-2">
                  <p className="text-sm font-medium">New Employee Onboarded</p>
                  <p className="text-xs text-gray-500">John Smith - Engineering</p>
                </div>
                <div className="border-b pb-2">
                  <p className="text-sm font-medium">Leave Approved</p>
                  <p className="text-xs text-gray-500">Jane Doe - 5 days annual leave</p>
                </div>
                <div className="border-b pb-2">
                  <p className="text-sm font-medium">Performance Review Due</p>
                  <p className="text-xs text-gray-500">15 employees this month</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Recruitment Update</p>
                  <p className="text-xs text-gray-500">3 offers sent, 2 accepted</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Payroll Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 border-b pb-3">
                  <div className="rounded-full bg-green-500 p-2">
                    <DollarSign className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Monthly Payroll</p>
                    <p className="text-lg font-bold text-gray-900">$2.4M</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Processed</span>
                    <Badge className="bg-green-500">240</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Pending</span>
                    <Badge className="bg-yellow-500">8</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Next Run</span>
                    <span className="text-gray-900 font-medium">Dec 30</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

