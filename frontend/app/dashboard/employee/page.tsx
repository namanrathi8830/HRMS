"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import { CalendarDays, Target, Clock, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function EmployeeDashboardPage() {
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
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-gray-600 mt-1">Here's your overview for today</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-none bg-gradient-to-br from-green-50 to-green-100 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Leave Balance</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">
                    15 <span className="text-lg text-gray-500">days</span>
                  </p>
                  <Badge className="mt-2 bg-green-500 hover:bg-green-600">Available</Badge>
                </div>
                <div className="rounded-full bg-green-500 p-3">
                  <CalendarDays className="h-6 w-6 text-white" />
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
          <Card className="border-none bg-gradient-to-br from-blue-50 to-blue-100 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Goals</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">
                    5 <span className="text-lg text-gray-500">goals</span>
                  </p>
                  <Badge className="mt-2 bg-blue-500 hover:bg-blue-600">In Progress</Badge>
                </div>
                <div className="rounded-full bg-blue-500 p-3">
                  <Target className="h-6 w-6 text-white" />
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
          <Card className="border-none bg-gradient-to-br from-orange-50 to-orange-100 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Hours This Week</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">
                    40 <span className="text-lg text-gray-500">hrs</span>
                  </p>
                  <Badge className="mt-2 bg-[#FF6F3C] hover:bg-[#FF6F3C]/90">On Track</Badge>
                </div>
                <div className="rounded-full bg-[#FF6F3C] p-3">
                  <Clock className="h-6 w-6 text-white" />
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
                  <p className="text-sm font-medium text-gray-600">Documents</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">
                    8 <span className="text-lg text-gray-500">files</span>
                  </p>
                  <Badge className="mt-2 bg-purple-500 hover:bg-purple-600">Verified</Badge>
                </div>
                <div className="rounded-full bg-purple-500 p-3">
                  <FileText className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Recent Leave Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Annual Leave</p>
                    <p className="text-sm text-gray-500">Dec 20 - Dec 25</p>
                  </div>
                  <Badge className="bg-yellow-500 hover:bg-yellow-600">Pending</Badge>
                </div>
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Sick Leave</p>
                    <p className="text-sm text-gray-500">Nov 15 - Nov 16</p>
                  </div>
                  <Badge className="bg-green-500 hover:bg-green-600">Approved</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Casual Leave</p>
                    <p className="text-sm text-gray-500">Nov 1 - Nov 2</p>
                  </div>
                  <Badge className="bg-green-500 hover:bg-green-600">Approved</Badge>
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
              <CardTitle className="text-lg font-semibold">Upcoming Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Complete Q4 Report</p>
                    <p className="text-sm text-gray-500">Due: Dec 31</p>
                  </div>
                  <Badge className="bg-orange-500 hover:bg-orange-600">In Progress</Badge>
                </div>
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Team Presentation</p>
                    <p className="text-sm text-gray-500">Due: Dec 15</p>
                  </div>
                  <Badge className="bg-blue-500 hover:bg-blue-600">Not Started</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Client Meeting Prep</p>
                    <p className="text-sm text-gray-500">Due: Dec 10</p>
                  </div>
                  <Badge className="bg-orange-500 hover:bg-orange-600">In Progress</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

