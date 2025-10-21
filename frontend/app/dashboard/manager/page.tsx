"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import { Users, UserCheck, Target, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function ManagerDashboardPage() {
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
          Manager Dashboard
        </h1>
        <p className="text-gray-600 mt-1">Welcome back, {user?.firstName}! Manage your team effectively</p>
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
                  <p className="text-sm font-medium text-gray-600">Team Members</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">12</p>
                  <Badge className="mt-2 bg-blue-500 hover:bg-blue-600">Active</Badge>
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
                  <p className="mt-2 text-3xl font-semibold text-gray-900">5</p>
                  <Badge className="mt-2 bg-yellow-500 hover:bg-yellow-600">Review</Badge>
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
                  <p className="text-sm font-medium text-gray-600">Team Goals</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">24</p>
                  <Badge className="mt-2 bg-green-500 hover:bg-green-600">On Track</Badge>
                </div>
                <div className="rounded-full bg-green-500 p-3">
                  <Target className="h-6 w-6 text-white" />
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
                  <p className="text-sm font-medium text-gray-600">Team Performance</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">92%</p>
                  <Badge className="mt-2 bg-purple-500 hover:bg-purple-600">Excellent</Badge>
                </div>
                <div className="rounded-full bg-purple-500 p-3">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Pending Leave Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">John Doe</p>
                    <p className="text-sm text-gray-500">Annual Leave • Dec 20-25</p>
                  </div>
                  <Badge className="bg-yellow-500 hover:bg-yellow-600">Pending</Badge>
                </div>
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Jane Smith</p>
                    <p className="text-sm text-gray-500">Sick Leave • Dec 18-19</p>
                  </div>
                  <Badge className="bg-yellow-500 hover:bg-yellow-600">Pending</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Mike Johnson</p>
                    <p className="text-sm text-gray-500">Casual Leave • Dec 22</p>
                  </div>
                  <Badge className="bg-yellow-500 hover:bg-yellow-600">Pending</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Team Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Development Team</p>
                    <p className="text-sm text-gray-500">8 members • 95% attendance</p>
                  </div>
                  <Badge className="bg-green-500 hover:bg-green-600">Excellent</Badge>
                </div>
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Project Completion</p>
                    <p className="text-sm text-gray-500">18/24 goals completed</p>
                  </div>
                  <Badge className="bg-blue-500 hover:bg-blue-600">75%</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Team Satisfaction</p>
                    <p className="text-sm text-gray-500">Based on recent surveys</p>
                  </div>
                  <Badge className="bg-purple-500 hover:bg-purple-600">4.5/5</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

