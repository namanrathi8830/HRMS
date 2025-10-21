"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { userAPI } from '@/lib/api';
import { format } from 'date-fns';
import { FileText, Download, Calendar, Users, DollarSign, Clock, Filter, Eye } from "lucide-react";
import { motion } from "framer-motion";

interface Report {
  id: string;
  name: string;
  type: string;
  description: string;
  generatedAt: string;
  generatedBy: string;
  status: string;
  downloadUrl?: string;
  recordCount: number;
}

export default function HRReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReportType, setSelectedReportType] = useState('all');
  const [dateRange, setDateRange] = useState({
    from: format(new Date(new Date().getFullYear(), new Date().getMonth(), 1), 'yyyy-MM-dd'),
    to: format(new Date(), 'yyyy-MM-dd')
  });

  useEffect(() => {
    fetchReports();
  }, [selectedReportType, dateRange]);

  const fetchReports = async () => {
    try {
      // Mock data - replace with actual API call
      const mockReports: Report[] = [
        {
          id: '1',
          name: 'Monthly Employee Report',
          type: 'EMPLOYEE',
          description: 'Comprehensive employee data including demographics, departments, and status',
          generatedAt: '2025-01-10T10:30:00Z',
          generatedBy: 'HR Admin',
          status: 'READY',
          downloadUrl: '/reports/monthly-employee-2025-01.pdf',
          recordCount: 100
        },
        {
          id: '2',
          name: 'Payroll Summary',
          type: 'PAYROLL',
          description: 'Monthly payroll summary with salary details and deductions',
          generatedAt: '2025-01-08T14:15:00Z',
          generatedBy: 'HR Admin',
          status: 'READY',
          downloadUrl: '/reports/payroll-2025-01.pdf',
          recordCount: 100
        },
        {
          id: '3',
          name: 'Attendance Report',
          type: 'ATTENDANCE',
          description: 'Employee attendance records and working hours analysis',
          generatedAt: '2025-01-05T09:45:00Z',
          generatedBy: 'HR Admin',
          status: 'READY',
          downloadUrl: '/reports/attendance-2025-01.pdf',
          recordCount: 2500
        },
        {
          id: '4',
          name: 'Leave Analysis',
          type: 'LEAVE',
          description: 'Leave patterns and trends across departments',
          generatedAt: '2025-01-03T16:20:00Z',
          generatedBy: 'HR Admin',
          status: 'READY',
          downloadUrl: '/reports/leave-analysis-2025-01.pdf',
          recordCount: 150
        },
        {
          id: '5',
          name: 'Performance Review',
          type: 'PERFORMANCE',
          description: 'Employee performance ratings and goal completion status',
          generatedAt: '2025-01-01T11:00:00Z',
          generatedBy: 'HR Admin',
          status: 'PROCESSING',
          recordCount: 100
        },
        {
          id: '6',
          name: 'Recruitment Metrics',
          type: 'RECRUITMENT',
          description: 'Hiring statistics, time-to-fill, and candidate pipeline',
          generatedAt: '2024-12-28T13:30:00Z',
          generatedBy: 'HR Admin',
          status: 'READY',
          downloadUrl: '/reports/recruitment-2024-12.pdf',
          recordCount: 25
        }
      ];

      let filteredReports = mockReports;
      if (selectedReportType !== 'all') {
        filteredReports = mockReports.filter(report => report.type === selectedReportType);
      }

      setReports(filteredReports);
    } catch (error) {
      console.error('Failed to fetch reports:', error);
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'READY':
        return <Badge className="bg-green-100 text-green-800">Ready</Badge>;
      case 'PROCESSING':
        return <Badge className="bg-yellow-100 text-yellow-800">Processing</Badge>;
      case 'FAILED':
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'EMPLOYEE':
        return <Users className="h-4 w-4" />;
      case 'PAYROLL':
        return <DollarSign className="h-4 w-4" />;
      case 'ATTENDANCE':
        return <Clock className="h-4 w-4" />;
      case 'LEAVE':
        return <Calendar className="h-4 w-4" />;
      case 'PERFORMANCE':
        return <FileText className="h-4 w-4" />;
      case 'RECRUITMENT':
        return <Users className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const handleGenerateReport = async (reportType: string) => {
    try {
      // Mock report generation - replace with actual API call
      console.log(`Generating ${reportType} report...`);
      alert(`${reportType} report generation started. You'll be notified when it's ready.`);
    } catch (error: any) {
      console.error('Failed to generate report:', error);
      alert(error.response?.data?.message || 'Failed to generate report');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">HR Reports</h1>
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
          <h1 className="text-3xl font-bold text-gray-900">HR Reports</h1>
          <p className="text-gray-600 mt-1">Generate and manage comprehensive HR reports</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleGenerateReport('EMPLOYEE')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium">Employee Report</h3>
                <p className="text-sm text-gray-500">Generate comprehensive employee data</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleGenerateReport('PAYROLL')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium">Payroll Report</h3>
                <p className="text-sm text-gray-500">Monthly payroll summary and details</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleGenerateReport('ATTENDANCE')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Clock className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-medium">Attendance Report</h3>
                <p className="text-sm text-gray-500">Employee attendance and hours analysis</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Label htmlFor="reportType">Report Type:</Label>
          <Select value={selectedReportType} onValueChange={setSelectedReportType}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Reports</SelectItem>
              <SelectItem value="EMPLOYEE">Employee</SelectItem>
              <SelectItem value="PAYROLL">Payroll</SelectItem>
              <SelectItem value="ATTENDANCE">Attendance</SelectItem>
              <SelectItem value="LEAVE">Leave</SelectItem>
              <SelectItem value="PERFORMANCE">Performance</SelectItem>
              <SelectItem value="RECRUITMENT">Recruitment</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor="fromDate">From:</Label>
          <Input
            id="fromDate"
            type="date"
            value={dateRange.from}
            onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
            className="w-auto"
          />
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor="toDate">To:</Label>
          <Input
            id="toDate"
            type="date"
            value={dateRange.to}
            onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
            className="w-auto"
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Reports</p>
                <p className="text-2xl font-bold text-gray-900">{reports.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Download className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Ready to Download</p>
                <p className="text-2xl font-bold text-gray-900">{reports.filter(r => r.status === 'READY').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Processing</p>
                <p className="text-2xl font-bold text-gray-900">{reports.filter(r => r.status === 'PROCESSING').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Records</p>
                <p className="text-2xl font-bold text-gray-900">{reports.reduce((sum, r) => sum + r.recordCount, 0)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Generated Reports
          </CardTitle>
          <CardDescription>
            View and download previously generated reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Records</TableHead>
                  <TableHead>Generated</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((report) => (
                  <motion.tr
                    key={report.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hover:bg-gray-50"
                  >
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="p-1 bg-gray-100 rounded">
                          {getTypeIcon(report.type)}
                        </div>
                        <span className="font-medium">{report.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{report.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <p className="max-w-xs truncate">{report.description}</p>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{report.recordCount.toLocaleString()}</span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{format(new Date(report.generatedAt), 'MMM dd, yyyy')}</p>
                        <p className="text-xs text-gray-500">{format(new Date(report.generatedAt), 'HH:mm')}</p>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(report.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        {report.status === 'READY' && report.downloadUrl && (
                          <Button size="sm" className="bg-[#FF6F3C] hover:bg-[#e55a2b]">
                            <Download className="h-4 w-4 mr-1" />
                            Download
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

      {/* Report Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Standard Report Templates</CardTitle>
          <CardDescription>
            Pre-configured report templates for common HR needs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Monthly Employee Summary</h4>
              <p className="text-sm text-gray-600 mb-3">Complete employee demographics, status, and department distribution</p>
              <Button size="sm" onClick={() => handleGenerateReport('EMPLOYEE_MONTHLY')}>
                Generate Report
              </Button>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Payroll Compliance Report</h4>
              <p className="text-sm text-gray-600 mb-3">Tax compliance, deductions, and payroll audit trail</p>
              <Button size="sm" onClick={() => handleGenerateReport('PAYROLL_COMPLIANCE')}>
                Generate Report
              </Button>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Attendance Analytics</h4>
              <p className="text-sm text-gray-600 mb-3">Working hours, overtime, and attendance patterns</p>
              <Button size="sm" onClick={() => handleGenerateReport('ATTENDANCE_ANALYTICS')}>
                Generate Report
              </Button>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Performance Review Summary</h4>
              <p className="text-sm text-gray-600 mb-3">Goal completion, ratings, and development needs</p>
              <Button size="sm" onClick={() => handleGenerateReport('PERFORMANCE_SUMMARY')}>
                Generate Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
