"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { payrollAPI } from '@/lib/api';
import { Payroll } from '@/lib/types';
import { format } from 'date-fns';
import { DollarSign, Download } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from '@/components/ui/button';

export default function EmployeePayrollPage() {
  const [payslips, setPayslips] = useState<Payroll[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayslips();
  }, []);

  const fetchPayslips = async () => {
    try {
      const response = await payrollAPI.getMyPayslips();
      setPayslips(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch payslips:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const colors: { [key: string]: string } = {
      DRAFT: 'bg-gray-500',
      PROCESSED: 'bg-blue-500',
      PAID: 'bg-green-500',
    };
    return <Badge className={colors[status] || 'bg-gray-500'}>{status}</Badge>;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const currentPayslip = payslips[0];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-semibold text-gray-900">Payroll</h1>
        <p className="text-gray-600 mt-1">View your salary and payslips</p>
      </motion.div>

      {/* Current Month Payslip */}
      {currentPayslip && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-none bg-gradient-to-br from-green-50 to-green-100 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">
                    {currentPayslip.month} {currentPayslip.year}
                  </CardTitle>
                  <CardDescription>Current Month Payslip</CardDescription>
                </div>
                {getStatusBadge(currentPayslip.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Gross Salary</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(currentPayslip.grossSalary)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Deductions</p>
                  <p className="text-2xl font-bold text-red-600">
                    -{formatCurrency(currentPayslip.deductions)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Net Salary</p>
                  <p className="text-2xl font-bold text-green-600">
                    {formatCurrency(currentPayslip.netSalary)}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Earnings</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Basic Salary</span>
                        <span className="font-medium">{formatCurrency(currentPayslip.basicSalary)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Allowances</span>
                        <span className="font-medium">{formatCurrency(currentPayslip.allowances)}</span>
                      </div>
                      <div className="flex justify-between text-sm font-semibold border-t pt-2">
                        <span>Gross Salary</span>
                        <span>{formatCurrency(currentPayslip.grossSalary)}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Deductions</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Tax</span>
                        <span className="font-medium">{formatCurrency(currentPayslip.deductions * 0.7)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Provident Fund</span>
                        <span className="font-medium">{formatCurrency(currentPayslip.deductions * 0.3)}</span>
                      </div>
                      <div className="flex justify-between text-sm font-semibold border-t pt-2">
                        <span>Total Deductions</span>
                        <span>{formatCurrency(currentPayslip.deductions)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Salary Overview */}
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-none bg-gradient-to-br from-blue-50 to-blue-100">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-blue-500 p-3">
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Annual CTC</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {currentPayslip ? formatCurrency(currentPayslip.grossSalary * 12) : '-'}
                  </p>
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
          <Card className="border-none bg-gradient-to-br from-green-50 to-green-100">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-green-500 p-3">
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Monthly Net</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {currentPayslip ? formatCurrency(currentPayslip.netSalary) : '-'}
                  </p>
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
          <Card className="border-none bg-gradient-to-br from-purple-50 to-purple-100">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-purple-500 p-3">
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">YTD Earnings</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(
                      payslips.reduce((sum, p) => sum + p.netSalary, 0)
                    )}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Payslip History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Payslip History</CardTitle>
            <CardDescription>View your past payslips</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">Loading...</div>
            ) : payslips.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No payslips available
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Period</TableHead>
                    <TableHead>Gross Salary</TableHead>
                    <TableHead>Deductions</TableHead>
                    <TableHead>Net Salary</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Processed</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payslips.map((payslip) => (
                    <TableRow key={payslip.id}>
                      <TableCell className="font-medium">
                        {payslip.month} {payslip.year}
                      </TableCell>
                      <TableCell>{formatCurrency(payslip.grossSalary)}</TableCell>
                      <TableCell>{formatCurrency(payslip.deductions)}</TableCell>
                      <TableCell className="font-semibold">
                        {formatCurrency(payslip.netSalary)}
                      </TableCell>
                      <TableCell>{getStatusBadge(payslip.status)}</TableCell>
                      <TableCell>
                        {payslip.processedAt
                          ? format(new Date(payslip.processedAt), 'MMM dd, yyyy')
                          : '-'}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4" />
                        </Button>
                      </TableCell>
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

