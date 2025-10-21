"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { userAPI } from '@/lib/api';
import { format } from 'date-fns';
import { BarChart3, TrendingUp, Users, Calendar, DollarSign, Clock, Download, Filter } from "lucide-react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

interface AnalyticsData {
  employees: any[];
  departments: string[];
  totalEmployees: number;
  activeEmployees: number;
  onLeaveEmployees: number;
  averageAge: number;
  genderDistribution: { male: number; female: number; other: number };
  departmentDistribution: { [key: string]: number };
  salaryDistribution: { [key: string]: number };
  tenureDistribution: { [key: string]: number };
}

export default function HRAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('6months');

  useEffect(() => {
    fetchAnalyticsData();
  }, [timeRange]);

  const fetchAnalyticsData = async () => {
    try {
      const response = await userAPI.getAll();
      const employees = response.data.users || [];
      
      // Process analytics data
      const departments = [...new Set(employees.map(emp => emp.department))];
      const totalEmployees = employees.length;
      const activeEmployees = employees.filter(emp => emp.status === 'ACTIVE').length;
      const onLeaveEmployees = employees.filter(emp => emp.status === 'ON_LEAVE').length;
      
      // Calculate average age (mock calculation)
      const averageAge = 32;
      
      // Gender distribution (mock data)
      const genderDistribution = { male: 65, female: 32, other: 3 };
      
      // Department distribution
      const departmentDistribution = employees.reduce((acc: any, emp) => {
        acc[emp.department] = (acc[emp.department] || 0) + 1;
        return acc;
      }, {});
      
      // Salary distribution (mock data)
      const salaryDistribution = {
        'Under $50k': 15,
        '$50k - $75k': 25,
        '$75k - $100k': 30,
        '$100k - $150k': 20,
        'Over $150k': 10
      };
      
      // Tenure distribution (mock data)
      const tenureDistribution = {
        'Less than 1 year': 20,
        '1-3 years': 35,
        '3-5 years': 25,
        '5-10 years': 15,
        'Over 10 years': 5
      };

      setAnalyticsData({
        employees,
        departments,
        totalEmployees,
        activeEmployees,
        onLeaveEmployees,
        averageAge,
        genderDistribution,
        departmentDistribution,
        salaryDistribution,
        tenureDistribution
      });
    } catch (error) {
      console.error('Failed to fetch analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Chart data preparation
  const departmentChartData = analyticsData ? Object.entries(analyticsData.departmentDistribution).map(([name, value]) => ({
    name,
    employees: value
  })) : [];

  const genderChartData = analyticsData ? [
    { name: 'Male', value: analyticsData.genderDistribution.male, color: '#3B82F6' },
    { name: 'Female', value: analyticsData.genderDistribution.female, color: '#EC4899' },
    { name: 'Other', value: analyticsData.genderDistribution.other, color: '#10B981' }
  ] : [];

  const salaryChartData = analyticsData ? Object.entries(analyticsData.salaryDistribution).map(([range, count]) => ({
    range,
    count
  })) : [];

  const tenureChartData = analyticsData ? Object.entries(analyticsData.tenureDistribution).map(([range, count]) => ({
    range,
    count
  })) : [];

  // Mock time series data
  const timeSeriesData = [
    { month: 'Jul', employees: 85, turnover: 3 },
    { month: 'Aug', employees: 88, turnover: 2 },
    { month: 'Sep', employees: 92, turnover: 1 },
    { month: 'Oct', employees: 95, turnover: 2 },
    { month: 'Nov', employees: 98, turnover: 1 },
    { month: 'Dec', employees: 100, turnover: 2 }
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">HR Analytics</h1>
        </div>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF6F3C]"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">HR Analytics</h1>
          <p className="text-gray-600 mt-1">Comprehensive insights into your workforce</p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Employees</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsData?.totalEmployees}</p>
                <p className="text-xs text-green-600">+5% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Employees</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsData?.activeEmployees}</p>
                <p className="text-xs text-green-600">+2% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">On Leave</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsData?.onLeaveEmployees}</p>
                <p className="text-xs text-red-600">+1 from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Average Age</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsData?.averageAge}</p>
                <p className="text-xs text-blue-600">Stable</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Employees by Department</CardTitle>
            <CardDescription>Distribution across different departments</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="employees" fill="#FF6F3C" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gender Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Gender Distribution</CardTitle>
            <CardDescription>Workforce gender breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={genderChartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {genderChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Employee Growth Over Time */}
        <Card>
          <CardHeader>
            <CardTitle>Employee Growth Trend</CardTitle>
            <CardDescription>Headcount and turnover over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="employees" stroke="#FF6F3C" strokeWidth={2} />
                <Line type="monotone" dataKey="turnover" stroke="#EF4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Salary Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Salary Distribution</CardTitle>
            <CardDescription>Employee salary ranges</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salaryChartData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="range" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="count" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tenure Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Employee Tenure</CardTitle>
            <CardDescription>How long employees have been with the company</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={tenureChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="count" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Performance Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Insights</CardTitle>
            <CardDescription>Key performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Employee Satisfaction</span>
                <Badge className="bg-green-100 text-green-800">4.2/5</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Retention Rate</span>
                <Badge className="bg-blue-100 text-blue-800">92%</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Avg. Training Hours</span>
                <Badge className="bg-purple-100 text-purple-800">24h</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Promotion Rate</span>
                <Badge className="bg-orange-100 text-orange-800">15%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Key Insights & Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-green-600 mb-2">Positive Trends</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Employee count growing steadily (+5% this month)</li>
                <li>• High retention rate of 92%</li>
                <li>• Strong gender diversity across departments</li>
                <li>• Good distribution of experience levels</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-orange-600 mb-2">Areas for Improvement</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Consider salary review for junior positions</li>
                <li>• Increase training hours for new hires</li>
                <li>• Monitor turnover in Engineering department</li>
                <li>• Expand diversity in leadership roles</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
