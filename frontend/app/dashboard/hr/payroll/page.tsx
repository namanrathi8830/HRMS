"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { userAPI, payrollAPI } from '@/lib/api';
import { format } from 'date-fns';
import { DollarSign, Users, Calendar, TrendingUp, Download, Filter, Eye, Edit } from "lucide-react";
import { motion } from "framer-motion";

interface PayrollRecord {
  id: string;
  userId: string;
  user: {
    firstName: string;
    lastName: string;
    employeeId: string;
    department: string;
    designation: string;
  };
  month: number;
  year: number;
  basicSalary: number;
  allowances: any;
  deductions: any;
  grossSalary: number;
  netSalary: number;
  status: string;
  processedAt?: string;
  paidAt?: string;
}

export default function HRPayrollPage() {
  const [payrollRecords, setPayrollRecords] = useState<PayrollRecord[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  useEffect(() => {
    fetchPayrollData();
    fetchEmployees();
  }, [selectedMonth, selectedYear, selectedDepartment]);

  const fetchPayrollData = async () => {
    try {
      // Mock data - replace with actual API call
      const mockPayroll: PayrollRecord[] = [
        {
          id: '1',
          userId: 'user1',
          user: { firstName: 'John', lastName: 'Smith', employeeId: 'EMP001', department: 'Engineering', designation: 'Senior Developer' },
          month: selectedMonth,
          year: selectedYear,
          basicSalary: 8000,
          allowances: { hra: 2000, transport: 1000, medical: 500 },
          deductions: { tax: 1200, pf: 800, insurance: 200 },
          grossSalary: 11500,
          netSalary: 9300,
          status: 'PAID',
          processedAt: '2025-01-05',
          paidAt: '2025-01-10'
        },
        {
          id: '2',
          userId: 'user2',
          user: { firstName: 'Sarah', lastName: 'Johnson', employeeId: 'EMP002', department: 'Marketing', designation: 'Marketing Manager' },
          month: selectedMonth,
          year: selectedYear,
          basicSalary: 10000,
          allowances: { hra: 2500, transport: 1200, medical: 600 },
          deductions: { tax: 1500, pf: 1000, insurance: 250 },
          grossSalary: 14300,
          netSalary: 11550,
          status: 'PAID',
          processedAt: '2025-01-05',
          paidAt: '2025-01-10'
        },
        {
          id: '3',
          userId: 'user3',
          user: { firstName: 'Mike', lastName: 'Chen', employeeId: 'EMP003', department: 'Engineering', designation: 'Junior Developer' },
          month: selectedMonth,
          year: selectedYear,
          basicSalary: 6000,
          allowances: { hra: 1500, transport: 800, medical: 400 },
          deductions: { tax: 900, pf: 600, insurance: 150 },
          grossSalary: 8700,
          netSalary: 7050,
          status: 'PROCESSED',
          processedAt: '2025-01-05'
        },
        {
          id: '4',
          userId: 'user4',
          user: { firstName: 'Emily', lastName: 'Davis', employeeId: 'EMP004', department: 'HR', designation: 'HR Specialist' },
          month: selectedMonth,
          year: selectedYear,
          basicSalary: 7000,
          allowances: { hra: 1750, transport: 900, medical: 450 },
          deductions: { tax: 1050, pf: 700, insurance: 175 },
          grossSalary: 10100,
          netSalary: 8175,
          status: 'DRAFT',
          processedAt: undefined
        }
      ];

      let filteredPayroll = mockPayroll;
      if (selectedDepartment !== 'all') {
        filteredPayroll = mockPayroll.filter(record => record.user.department === selectedDepartment);
      }

      setPayrollRecords(filteredPayroll);
    } catch (error) {
      console.error('Failed to fetch payroll data:', error);
      setPayrollRecords([]);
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
      case 'DRAFT':
        return <Badge className="bg-gray-100 text-gray-800">Draft</Badge>;
      case 'PROCESSED':
        return <Badge className="bg-blue-100 text-blue-800">Processed</Badge>;
      case 'PAID':
        return <Badge className="bg-green-100 text-green-800">Paid</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  // Calculate statistics
  const stats = {
    totalEmployees: employees.length,
    totalGrossSalary: payrollRecords.reduce((sum, record) => sum + record.grossSalary, 0),
    totalNetSalary: payrollRecords.reduce((sum, record) => sum + record.netSalary, 0),
    totalDeductions: payrollRecords.reduce((sum, record) => sum + (record.grossSalary - record.netSalary), 0),
    paidCount: payrollRecords.filter(r => r.status === 'PAID').length,
    pendingCount: payrollRecords.filter(r => r.status !== 'PAID').length
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Payroll Management</h1>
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
          <h1 className="text-3xl font-bold text-gray-900">Payroll Management</h1>
          <p className="text-gray-600 mt-1">Manage employee payroll and salary processing</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Payslips
          </Button>
          <Button className="bg-[#FF6F3C] hover:bg-[#e55a2b]">
            <Calendar className="h-4 w-4 mr-2" />
            Process Payroll
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Label htmlFor="month">Month:</Label>
          <Select value={selectedMonth.toString()} onValueChange={(value) => setSelectedMonth(parseInt(value))}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {months.map((month, index) => (
                <SelectItem key={index + 1} value={(index + 1).toString()}>
                  {month}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor="year">Year:</Label>
          <Input
            id="year"
            type="number"
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="w-20"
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
              <DollarSign className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Gross Salary</p>
                <p className="text-2xl font-bold text-gray-900">${stats.totalGrossSalary.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Net Salary</p>
                <p className="text-2xl font-bold text-gray-900">${stats.totalNetSalary.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Paid This Month</p>
                <p className="text-2xl font-bold text-gray-900">{stats.paidCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payroll Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Payroll Records - {months[selectedMonth - 1]} {selectedYear}
          </CardTitle>
          <CardDescription>
            Employee payroll details and processing status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Basic Salary</TableHead>
                  <TableHead>Allowances</TableHead>
                  <TableHead>Deductions</TableHead>
                  <TableHead>Gross Salary</TableHead>
                  <TableHead>Net Salary</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payrollRecords.map((record) => (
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
                        <p className="text-xs text-gray-400">{record.user.designation}</p>
                      </div>
                    </TableCell>
                    <TableCell>{record.user.department}</TableCell>
                    <TableCell>${record.basicSalary.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>HRA: ${record.allowances.hra}</p>
                        <p>Transport: ${record.allowances.transport}</p>
                        <p>Medical: ${record.allowances.medical}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>Tax: ${record.deductions.tax}</p>
                        <p>PF: ${record.deductions.pf}</p>
                        <p>Insurance: ${record.deductions.insurance}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">${record.grossSalary.toLocaleString()}</TableCell>
                    <TableCell className="font-bold text-green-600">${record.netSalary.toLocaleString()}</TableCell>
                    <TableCell>{getStatusBadge(record.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        {record.status === 'DRAFT' && (
                          <Button size="sm" className="bg-[#FF6F3C] hover:bg-[#e55a2b]">
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Processing Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.paidCount}</div>
              <div className="text-sm text-gray-600">Payslips Paid</div>
              <div className="text-xs text-green-600 mt-1">✓ Processing Complete</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.pendingCount}</div>
              <div className="text-sm text-gray-600">Pending Processing</div>
              <div className="text-xs text-yellow-600 mt-1">⏳ In Progress</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">${stats.totalDeductions.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Total Deductions</div>
              <div className="text-xs text-blue-600 mt-1">📊 This Month</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
