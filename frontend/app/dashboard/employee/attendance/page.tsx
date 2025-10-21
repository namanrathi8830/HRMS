"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { attendanceAPI } from '@/lib/api';
import { Attendance } from '@/lib/types';
import { format } from 'date-fns';
import { Clock, LogIn, LogOut as LogOutIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function EmployeeAttendancePage() {
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [todayAttendance, setTodayAttendance] = useState<Attendance | null>(null);
  const [checkingIn, setCheckingIn] = useState(false);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await attendanceAPI.getMyAttendance();
      setAttendance(response.data.data || []);
      
      // Find today's attendance
      const today = new Date().toISOString().split('T')[0];
      const todayRecord = (response.data.data || []).find(
        (a: Attendance) => a.date.startsWith(today)
      );
      setTodayAttendance(todayRecord || null);
    } catch (error) {
      console.error('Failed to fetch attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    try {
      setCheckingIn(true);
      await attendanceAPI.checkIn({ location: 'Office' });
      fetchAttendance();
    } catch (error: any) {
      console.error('Failed to check in:', error);
      alert(error.response?.data?.message || 'Failed to check in');
    } finally {
      setCheckingIn(false);
    }
  };

  const handleCheckOut = async () => {
    try {
      setCheckingIn(true);
      await attendanceAPI.checkOut({});
      fetchAttendance();
    } catch (error: any) {
      console.error('Failed to check out:', error);
      alert(error.response?.data?.message || 'Failed to check out');
    } finally {
      setCheckingIn(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const colors: { [key: string]: string } = {
      PRESENT: 'bg-green-500',
      ABSENT: 'bg-red-500',
      HALF_DAY: 'bg-yellow-500',
      LEAVE: 'bg-blue-500',
      HOLIDAY: 'bg-purple-500',
    };
    return <Badge className={colors[status] || 'bg-gray-500'}>{status}</Badge>;
  };

  const calculateStats = () => {
    const present = attendance.filter((a) => a.status === 'PRESENT').length;
    const absent = attendance.filter((a) => a.status === 'ABSENT').length;
    const totalHours = attendance.reduce((sum, a) => sum + (a.hoursWorked || 0), 0);
    
    return { present, absent, totalHours };
  };

  const stats = calculateStats();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-semibold text-gray-900">Attendance</h1>
        <p className="text-gray-600 mt-1">Track your attendance and working hours</p>
      </motion.div>

      {/* Check In/Out Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-none bg-gradient-to-br from-orange-50 to-orange-100 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-1">Today's Status</h2>
                <div className="space-y-2">
                  {todayAttendance?.checkIn && (
                    <p className="text-sm text-gray-600">
                      Check In: {format(new Date(todayAttendance.checkIn), 'hh:mm a')}
                    </p>
                  )}
                  {todayAttendance?.checkOut && (
                    <p className="text-sm text-gray-600">
                      Check Out: {format(new Date(todayAttendance.checkOut), 'hh:mm a')}
                    </p>
                  )}
                  {todayAttendance?.hoursWorked && (
                    <p className="text-sm text-gray-600">
                      Hours Worked: {todayAttendance.hoursWorked.toFixed(2)} hrs
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                {!todayAttendance ? (
                  <Button
                    onClick={handleCheckIn}
                    disabled={checkingIn}
                    className="bg-green-500 hover:bg-green-600 gap-2"
                  >
                    <LogIn className="h-4 w-4" />
                    Check In
                  </Button>
                ) : !todayAttendance.checkOut ? (
                  <Button
                    onClick={handleCheckOut}
                    disabled={checkingIn}
                    className="bg-red-500 hover:bg-red-600 gap-2"
                  >
                    <LogOutIcon className="h-4 w-4" />
                    Check Out
                  </Button>
                ) : (
                  <Badge className="bg-green-500 text-base px-4 py-2">
                    Day Complete
                  </Badge>
                )}
                {todayAttendance && (
                  <p className="text-xs text-center text-gray-600">
                    {todayAttendance.location || 'Office'}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-none bg-gradient-to-br from-green-50 to-green-100">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-green-500 p-3">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Present Days</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.present}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-none bg-gradient-to-br from-red-50 to-red-100">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-red-500 p-3">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Absent Days</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.absent}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-none bg-gradient-to-br from-blue-50 to-blue-100">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-blue-500 p-3">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Hours</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalHours.toFixed(1)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Attendance History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Attendance History</CardTitle>
            <CardDescription>Your attendance records</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">Loading...</div>
            ) : attendance.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No attendance records found
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Check In</TableHead>
                    <TableHead>Check Out</TableHead>
                    <TableHead>Hours</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendance.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>{format(new Date(record.date), 'MMM dd, yyyy')}</TableCell>
                      <TableCell>
                        {record.checkIn ? format(new Date(record.checkIn), 'hh:mm a') : '-'}
                      </TableCell>
                      <TableCell>
                        {record.checkOut ? format(new Date(record.checkOut), 'hh:mm a') : '-'}
                      </TableCell>
                      <TableCell>
                        {record.hoursWorked ? `${record.hoursWorked.toFixed(2)} hrs` : '-'}
                      </TableCell>
                      <TableCell>{record.location || '-'}</TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

