"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Briefcase, Clock, Users } from "lucide-react";
import { motion } from "framer-motion";

// Sample data
const productivityData = [
  { time: "08:00 AM", value: 20 },
  { time: "09:40 AM", value: 45 },
  { time: "11:00 AM", value: 65 },
  { time: "12:26 PM", value: 55 },
  { time: "01:50 PM", value: 75 },
  { time: "03:13 PM", value: 70 },
  { time: "04:36 PM", value: 85 },
  { time: "06:00 PM", value: 90 },
  { time: "07:23 PM", value: 95 },
  { time: "08:46 PM", value: 85 },
  { time: "09:55 PM", value: 100 },
];

const calendarData = [
  { day: "Sun", date: 1 },
  { day: "Mon", date: 2 },
  { day: "Tue", date: 3 },
  { day: "Wed", date: 4 },
  { day: "Thu", date: 5 },
  { day: "Fri", date: 6 },
  { day: "Sat", date: 7 },
  { day: "Sun", date: 8, active: true },
  { day: "Mon", date: 9 },
  { day: "Tue", date: 10 },
  { day: "Wed", date: 11 },
  { day: "Thu", date: 12 },
  { day: "Fri", date: 13 },
  { day: "Sat", date: 14 },
  { day: "Sun", date: 15 },
  { day: "Mon", date: 16 },
  { day: "Tue", date: 17 },
  { day: "Wed", date: 18, active: true },
  { day: "Thu", date: 19 },
  { day: "Fri", date: 20 },
  { day: "Sat", date: 21 },
  { day: "Sun", date: 22 },
  { day: "Mon", date: 23 },
  { day: "Tue", date: 24 },
  { day: "Wed", date: 25 },
  { day: "Thu", date: 26, active: true },
  { day: "Fri", date: 27 },
  { day: "Sat", date: 28 },
];

const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-semibold text-gray-900">Dashboard</h1>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-none bg-gradient-to-br from-green-50 to-green-100 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Projects</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">95 <span className="text-lg text-gray-500">/100</span></p>
                  <div className="mt-2 flex items-center gap-1 text-xs text-green-600">
                    <TrendingDown className="h-3 w-3" />
                    <span>10% decrease from last month</span>
                  </div>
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
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="border-none bg-gradient-to-br from-orange-50 to-orange-100 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Time Spent</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">1022 <span className="text-lg text-gray-500">/1300 Hrs</span></p>
                  <div className="mt-2 flex items-center gap-1 text-xs text-orange-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>8% increase from last month</span>
                  </div>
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
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="border-none bg-gradient-to-br from-blue-50 to-blue-100 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Hiring</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">30+ <span className="text-lg text-gray-500">Opening</span></p>
                  <div className="mt-2 flex items-center gap-1 text-xs text-blue-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>2% increase from last month</span>
                  </div>
                </div>
                <div className="rounded-full bg-blue-500 p-3">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Productivity Bar Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Productivity Bar</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={productivityData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF6F3C" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#FF6F3C" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#FF6F3C"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorValue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Current Task Progress */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="border-none shadow-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Current Task Progress</CardTitle>
              <select className="rounded-md border border-gray-200 px-3 py-1 text-sm">
                <option>Tuesday</option>
                <option>Monday</option>
                <option>Wednesday</option>
              </select>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Badge className="bg-green-500 hover:bg-green-600">Phase 1</Badge>
                  <Badge className="bg-[#FF6F3C] hover:bg-[#FF6F3C]/90">Phase 2</Badge>
                  <Badge className="bg-[#FF6F3C] hover:bg-[#FF6F3C]/90">Phase 3</Badge>
                  <Badge className="bg-gray-300 hover:bg-gray-400 text-gray-700">Phase 4</Badge>
                </div>
              </div>
              <Progress value={65} className="h-3" />
            </CardContent>
          </Card>
        </motion.div>

        {/* Time Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="border-none shadow-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Time Tracker</CardTitle>
              <select className="rounded-md border border-gray-200 px-3 py-1 text-sm">
                <option>Tuesday</option>
              </select>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <div className="relative">
                <svg className="h-48 w-48 -rotate-90 transform">
                  <circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="#f0f0f0"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="#FF6F3C"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 80 * 0.6} ${2 * Math.PI * 80}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-4xl font-bold text-gray-900">08:30</p>
                  <p className="text-sm text-gray-500">Working Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Active Day Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card className="border-none shadow-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Your Active Day</CardTitle>
              <select className="rounded-md border border-gray-200 px-3 py-1 text-sm">
                <option>November</option>
              </select>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="text-center text-xs font-medium text-gray-500">
                    {day}
                  </div>
                ))}
                {calendarData.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium ${
                      item.active
                        ? "bg-[#FF6F3C] text-white"
                        : item.date === 18
                        ? "bg-red-500 text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {item.date}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Overall Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex justify-end"
      >
        <Card className="w-80 border-none shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Overall Progress</CardTitle>
            <select className="rounded-md border border-gray-200 px-3 py-1 text-sm">
              <option>All</option>
            </select>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-8">
            <div className="relative">
              <svg className="h-48 w-48 -rotate-90 transform">
                <circle
                  cx="96"
                  cy="96"
                  r="70"
                  stroke="#f0f0f0"
                  strokeWidth="16"
                  fill="none"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="70"
                  stroke="#10B981"
                  strokeWidth="16"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 70 * 0.72} ${2 * Math.PI * 70}`}
                  strokeLinecap="round"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="70"
                  stroke="#F59E0B"
                  strokeWidth="16"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 70 * 0.15} ${2 * Math.PI * 70}`}
                  strokeDashoffset={`-${2 * Math.PI * 70 * 0.72}`}
                  strokeLinecap="round"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="70"
                  stroke="#EF4444"
                  strokeWidth="16"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 70 * 0.13} ${2 * Math.PI * 70}`}
                  strokeDashoffset={`-${2 * Math.PI * 70 * 0.87}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-4xl font-bold text-gray-900">72%</p>
                <p className="text-sm text-gray-500">Completed</p>
              </div>
            </div>
            <div className="ml-6 space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-green-500" />
                <span className="text-sm text-gray-600">25</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-[#F59E0B]" />
                <span className="text-sm text-gray-600">50</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <span className="text-sm text-gray-600">100</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

