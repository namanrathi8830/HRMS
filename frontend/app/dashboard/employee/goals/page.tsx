"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { goalAPI } from '@/lib/api';
import { Goal } from '@/lib/types';
import { format } from 'date-fns';
import { Target, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function EmployeeGoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const response = await goalAPI.getMyGoals();
      setGoals(response.data.goals || []);
    } catch (error) {
      console.error('Failed to fetch goals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (goalId: string, newStatus: string) => {
    try {
      await goalAPI.updateStatus(goalId, { status: newStatus });
      fetchGoals();
    } catch (error) {
      console.error('Failed to update goal status:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'NOT_STARTED':
        return 'bg-gray-500';
      case 'IN_PROGRESS':
        return 'bg-blue-500';
      case 'COMPLETED':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const goalsByStatus = {
    NOT_STARTED: goals.filter((g) => g.status === 'NOT_STARTED'),
    IN_PROGRESS: goals.filter((g) => g.status === 'IN_PROGRESS'),
    COMPLETED: goals.filter((g) => g.status === 'COMPLETED'),
  };

  const renderGoalCard = (goal: Goal) => (
    <motion.div
      key={goal.id}
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
    >
      <Card className="mb-3 cursor-pointer hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-medium text-gray-900">{goal.title}</h3>
            <Badge className={getStatusColor(goal.status)}>
              {goal.status.replace('_', ' ')}
            </Badge>
          </div>
          {goal.description && (
            <p className="text-sm text-gray-600 mb-3">{goal.description}</p>
          )}
          <div className="flex items-center gap-4 text-xs text-gray-500">
            {goal.dueDate && (
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                Due: {format(new Date(goal.dueDate), 'MMM dd, yyyy')}
              </div>
            )}
            <div className="flex items-center gap-1">
              <Target className="h-3 w-3" />
              Assigned by: {goal.manager?.firstName} {goal.manager?.lastName}
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            {goal.status !== 'NOT_STARTED' && (
              <button
                onClick={() => handleStatusChange(goal.id, 'NOT_STARTED')}
                className="text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200"
              >
                Move to Not Started
              </button>
            )}
            {goal.status !== 'IN_PROGRESS' && (
              <button
                onClick={() => handleStatusChange(goal.id, 'IN_PROGRESS')}
                className="text-xs px-2 py-1 rounded bg-blue-100 hover:bg-blue-200"
              >
                Move to In Progress
              </button>
            )}
            {goal.status !== 'COMPLETED' && (
              <button
                onClick={() => handleStatusChange(goal.id, 'COMPLETED')}
                className="text-xs px-2 py-1 rounded bg-green-100 hover:bg-green-200"
              >
                Move to Completed
              </button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-semibold text-gray-900">My Goals</h1>
        <p className="text-gray-600 mt-1">Track your goals and progress</p>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-none bg-gradient-to-br from-gray-50 to-gray-100">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">
                {goalsByStatus.NOT_STARTED.length}
              </p>
              <p className="text-sm text-gray-600 mt-1">Not Started</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none bg-gradient-to-br from-blue-50 to-blue-100">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">
                {goalsByStatus.IN_PROGRESS.length}
              </p>
              <p className="text-sm text-gray-600 mt-1">In Progress</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none bg-gradient-to-br from-green-50 to-green-100">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">
                {goalsByStatus.COMPLETED.length}
              </p>
              <p className="text-sm text-gray-600 mt-1">Completed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Kanban Board */}
      {loading ? (
        <div className="text-center py-12">Loading goals...</div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Not Started Column */}
          <Card className="border-2 border-gray-200">
            <CardHeader className="bg-gray-50">
              <CardTitle className="text-base flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-gray-500"></span>
                Not Started
                <Badge variant="outline" className="ml-auto">
                  {goalsByStatus.NOT_STARTED.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 min-h-[400px]">
              {goalsByStatus.NOT_STARTED.map(renderGoalCard)}
              {goalsByStatus.NOT_STARTED.length === 0 && (
                <p className="text-center text-gray-400 py-8">No goals</p>
              )}
            </CardContent>
          </Card>

          {/* In Progress Column */}
          <Card className="border-2 border-blue-200">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-base flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-blue-500"></span>
                In Progress
                <Badge variant="outline" className="ml-auto">
                  {goalsByStatus.IN_PROGRESS.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 min-h-[400px]">
              {goalsByStatus.IN_PROGRESS.map(renderGoalCard)}
              {goalsByStatus.IN_PROGRESS.length === 0 && (
                <p className="text-center text-gray-400 py-8">No goals</p>
              )}
            </CardContent>
          </Card>

          {/* Completed Column */}
          <Card className="border-2 border-green-200">
            <CardHeader className="bg-green-50">
              <CardTitle className="text-base flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-green-500"></span>
                Completed
                <Badge variant="outline" className="ml-auto">
                  {goalsByStatus.COMPLETED.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 min-h-[400px]">
              {goalsByStatus.COMPLETED.map(renderGoalCard)}
              {goalsByStatus.COMPLETED.length === 0 && (
                <p className="text-center text-gray-400 py-8">No goals</p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

