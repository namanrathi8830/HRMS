"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { userAPI, attendanceAPI } from '@/lib/api';
import { format } from 'date-fns';
import { Clock, Users, Calendar, TrendingUp, Search, Download, Filter } from "lucide-react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface AttendanceRecord {
  id: string;
  userId: string;
  user: {
    firstName: string;
    lastName: string;
    employeeId: string;
    department: string;
  };
  date: string;
  checkIn?: string;
  checkOut?: string;
  hoursWorked?: number;
  status: string;
  location: string;
}

export default function HRAttendancePage() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  useEffect(() => {
    fetchAttendanceData();
    fetchEmployees();
  }, [selectedDate, selectedDepartment]);

  const fetchAttendanceData = async () => {
    try {
      // Mock data - replace with actual API call
      const mockAttendance: AttendanceRecord[] = [
        {
          id: '1',
          userId: 'user1',
          user: { firstName: 'John', lastName: 'Smith', employeeId: 'EMP001', department: 'Engineering' },
          date: selectedDate,
          checkIn: '09:00',
          checkOut: '17:30',
          hoursWorked: 8.5,
          status: 'PRESENT',
          location: 'Office'
        },
        {
          id: '2',
          userId: 'user2',
          user: { firstName: 'Sarah', lastName: 'Johnson', employeeId: 'EMP002', department: 'Marketing' },
          date: selectedDate,
          checkIn: '09:15',
          checkOut: '18:00',
          hoursWorked: 8.75,
          status: 'PRESENT',
          location: 'Office'
        },
        {
          id: '3',
          userId: 'user3',
          user: { firstName: 'Mike', lastName: 'Chen', employeeId: 'EMP003', department: 'Engineering' },
          date: selectedDate,
          status: 'ABSENT',
          location: 'Remote'
        },
        {
          id: '4',
          userId: 'user4',
          user: { firstName: 'Emily', lastName: 'Davis', employeeId: 'EMP004', department: 'HR' },
          date: selectedDate,
          checkIn: '08:45',
          checkOut: '17:15',
          hoursWorked: 8.5,
          status: 'PRESENT',
          location: 'Office'
        }
      ];

      let filteredAttendance = mockAttendance;
      if (selectedDepartment !== 'all') {
        filteredAttendance = mockAttendance.filter(record => record.user.department === selectedDepartment);
      }

      setAttendance(filteredAttendance);
    } catch (error) {
      console.error('Failed to fetch attendance data:', error);
      setAttendance([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await userAPI.getAll();
      setEmployees(response.data.users || []);
    } catch (error) {
      console.error('Failed to fetch employees:', error);
      setEmployees([]);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PRESENT':
        return <Badge className="bg-green-100 text-green-800">Present</Badge>;
      case 'ABSENT':
        return <Badge className="bg-red-100 text-red-800">Absent</Badge>;
      case 'HALF_DAY':
        return <Badge className="bg-yellow-100 text-yellow-800">Half Day</Badge>;
      case 'LEAVE':
        return <Badge className="bg-blue-100 text-blue-800">On Leave</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getLocationBadge = (location: string) => {
    switch (location) {
      case 'Office':
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Office</Badge>;
      case 'Remote':
        return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Remote</Badge>;
      case 'Field':
        return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">Field</Badge>;
      default:
        return <Badge variant="outline">{location}</Badge>;
    }
  };

  // Calculate statistics
  const stats = {
    totalEmployees: employees.length,
    presentToday: attendance.filter(a => a.status === 'PRESENT').length,
    absentToday: attendance.filter(a => a.status === 'ABSENT').length,
    averageHours: attendance.filter(a => a.hoursWorked).reduce((sum, a) => sum + (a.hoursWorked || 0), 0) / attendance.filter(a => a.hoursWorked).length || 0
  };

  // Chart data
  const attendanceChartData = [
    { name: 'Present', value: stats.presentToday, color: '#10B981' },
    { name: 'Absent', value: stats.absentToday, color: '#EF4444' },
    { name: 'On Leave', value: attendance.filter(a => a.status === 'LEAVE').length, color: '#3B82F6' }
  ];

  const departmentStats = employees.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const departmentChartData = Object.entries(departmentStats).map(([name, value]) => ({
    name,
    employees: value
  }));

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Attendance Management</h1>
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
          <h1 className="text-3xl font-bold text-gray-900">Attendance Management</h1>
          <p className="text-gray-600 mt-1">Monitor and manage employee attendance across the organization</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Label htmlFor="date">Date:</Label>
          <Input
            id="date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-auto"
          />
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor="department">Department:</Label>
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="Engineering">Engineering</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="HR">Human Resources</SelectItem>
              <SelectItem value="Sales">Sales</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Employees</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalEmployees}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Present Today</p>
                <p className="text-2xl font-bold text-gray-900">{stats.presentToday}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Absent Today</p>
                <p className="text-2xl font-bold text-gray-900">{stats.absentToday}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Hours</p>
                <p className="text-2xl font-bold text-gray-900">{stats.averageHours.toFixed(1)}h</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Overview</CardTitle>
            <CardDescription>Today's attendance distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={attendanceChartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {attendanceChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Employees by Department</CardTitle>
            <CardDescription>Distribution across departments</CardDescription>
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
      </div>

      {/* Attendance Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Attendance Records - {format(new Date(selectedDate), 'MMMM dd, yyyy')}
          </CardTitle>
          <CardDescription>
            Detailed attendance records for {selectedDate}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Check In</TableHead>
                  <TableHead>Check Out</TableHead>
                  <TableHead>Hours Worked</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendance.map((record) => (
                  <motion.tr
                    key={record.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hover:bg-gray-50"
                  >
                    <TableCell>
                      <div>
                        <p className="font-medium">{record.user.firstName} {record.user.lastName}</p>
                        <p className="text-sm text-gray-500">{record.user.employeeId}</p>
                      </div>
                    </TableCell>
                    <TableCell>{record.user.department}</TableCell>
                    <TableCell>
                      {record.checkIn ? (
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          {record.checkIn}
                        </Badge>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {record.checkOut ? (
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                          {record.checkOut}
                        </Badge>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {record.hoursWorked ? (
                        <span className="font-medium">{record.hoursWorked}h</span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>{getLocationBadge(record.location)}</TableCell>
                    <TableCell>{getStatusBadge(record.status)}</TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
