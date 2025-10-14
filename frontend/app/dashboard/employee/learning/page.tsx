"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { learningAPI } from '@/lib/api';
import { Learning } from '@/lib/types';
import { format } from 'date-fns';
import { BookOpen, Trophy } from "lucide-react";
import { motion } from "framer-motion";

export default function EmployeeLearningPage() {
  const [courses, setCourses] = useState<Learning[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await learningAPI.getMyCourses();
      setCourses(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProgress = async (courseId: string, progress: number) => {
    try {
      await learningAPI.updateProgress(courseId, { progress });
      fetchCourses();
    } catch (error) {
      console.error('Failed to update progress:', error);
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
      case 'EXPIRED':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const coursesByStatus = {
    NOT_STARTED: courses.filter((c) => c.status === 'NOT_STARTED'),
    IN_PROGRESS: courses.filter((c) => c.status === 'IN_PROGRESS'),
    COMPLETED: courses.filter((c) => c.status === 'COMPLETED'),
  };

  const totalCompleted = coursesByStatus.COMPLETED.length;
  const averageProgress =
    courses.length > 0
      ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)
      : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-semibold text-gray-900">Learning & Development</h1>
        <p className="text-gray-600 mt-1">Track your courses and progress</p>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-none bg-gradient-to-br from-blue-50 to-blue-100">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-blue-500 p-3">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Courses</p>
                  <p className="text-2xl font-bold text-gray-900">{courses.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-none bg-gradient-to-br from-green-50 to-green-100">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-green-500 p-3">
                  <Trophy className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">{totalCompleted}</p>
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
          <Card className="border-none bg-gradient-to-br from-orange-50 to-orange-100">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#FF6F3C] p-3">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Progress</p>
                  <p className="text-2xl font-bold text-gray-900">{averageProgress}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Courses Kanban */}
      {loading ? (
        <div className="text-center py-12">Loading courses...</div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Not Started Column */}
          <Card className="border-2 border-gray-200">
            <CardHeader className="bg-gray-50">
              <CardTitle className="text-base flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-gray-500"></span>
                Not Started
                <Badge variant="outline" className="ml-auto">
                  {coursesByStatus.NOT_STARTED.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 min-h-[400px]">
              {coursesByStatus.NOT_STARTED.map((course) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Card className="mb-3">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-gray-900">{course.courseTitle}</h3>
                        <Badge className={getStatusColor(course.status)}>
                          {course.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      {course.courseDescription && (
                        <p className="text-sm text-gray-600 mb-3">{course.courseDescription}</p>
                      )}
                      <div className="mb-2">
                        <div className="flex justify-between text-xs mb-1">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                      <Button
                        size="sm"
                        className="w-full mt-2"
                        onClick={() => handleUpdateProgress(course.id, 25)}
                      >
                        Start Course
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              {coursesByStatus.NOT_STARTED.length === 0 && (
                <p className="text-center text-gray-400 py-8">No courses</p>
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
                  {coursesByStatus.IN_PROGRESS.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 min-h-[400px]">
              {coursesByStatus.IN_PROGRESS.map((course) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Card className="mb-3">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-gray-900">{course.courseTitle}</h3>
                        <Badge className={getStatusColor(course.status)}>
                          {course.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      {course.courseDescription && (
                        <p className="text-sm text-gray-600 mb-3">{course.courseDescription}</p>
                      )}
                      <div className="mb-2">
                        <div className="flex justify-between text-xs mb-1">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                      <div className="flex gap-2 mt-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1"
                          onClick={() =>
                            handleUpdateProgress(course.id, Math.min(100, course.progress + 25))
                          }
                        >
                          +25%
                        </Button>
                        {course.progress >= 100 && (
                          <Button
                            size="sm"
                            className="flex-1 bg-green-500"
                            onClick={() => handleUpdateProgress(course.id, 100)}
                          >
                            Complete
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              {coursesByStatus.IN_PROGRESS.length === 0 && (
                <p className="text-center text-gray-400 py-8">No courses</p>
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
                  {coursesByStatus.COMPLETED.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 min-h-[400px]">
              {coursesByStatus.COMPLETED.map((course) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Card className="mb-3">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-gray-900">{course.courseTitle}</h3>
                        <Badge className={getStatusColor(course.status)}>
                          <Trophy className="h-3 w-3 mr-1" />
                          Completed
                        </Badge>
                      </div>
                      {course.courseDescription && (
                        <p className="text-sm text-gray-600 mb-3">{course.courseDescription}</p>
                      )}
                      {course.completedAt && (
                        <p className="text-xs text-gray-500">
                          Completed on: {format(new Date(course.completedAt), 'MMM dd, yyyy')}
                        </p>
                      )}
                      <Progress value={100} className="h-2 mt-2" />
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              {coursesByStatus.COMPLETED.length === 0 && (
                <p className="text-center text-gray-400 py-8">No courses</p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

