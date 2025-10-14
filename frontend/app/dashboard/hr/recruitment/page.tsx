"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { userAPI } from '@/lib/api';
import { format } from 'date-fns';
import { Briefcase, Search, MoreVertical, Plus, Users, Calendar, Star, FileText, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useForm } from 'react-hook-form';

interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  status: string;
  postedAt: string;
  applicationsCount: number;
}

interface Application {
  id: string;
  jobId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  status: string;
  appliedAt: string;
  aiScore?: number;
}

export default function HRRecruitmentPage() {
  const [jobPostings, setJobPostings] = useState<JobPosting[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { register, handleSubmit, setValue, reset } = useForm();

  useEffect(() => {
    fetchJobPostings();
    fetchApplications();
  }, []);

  const fetchJobPostings = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockJobs: JobPosting[] = [
        {
          id: '1',
          title: 'Senior Software Engineer',
          department: 'Engineering',
          location: 'Remote',
          employmentType: 'Full-time',
          status: 'OPEN',
          postedAt: '2025-01-10',
          applicationsCount: 12
        },
        {
          id: '2',
          title: 'Product Manager',
          department: 'Product',
          location: 'San Francisco',
          employmentType: 'Full-time',
          status: 'OPEN',
          postedAt: '2025-01-08',
          applicationsCount: 8
        },
        {
          id: '3',
          title: 'UX Designer',
          department: 'Design',
          location: 'New York',
          employmentType: 'Full-time',
          status: 'CLOSED',
          postedAt: '2025-01-05',
          applicationsCount: 15
        }
      ];
      setJobPostings(mockJobs);
    } catch (error) {
      console.error('Failed to fetch job postings:', error);
      setJobPostings([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockApplications: Application[] = [
        {
          id: '1',
          jobId: '1',
          candidateName: 'John Smith',
          candidateEmail: 'john@email.com',
          candidatePhone: '+1-555-0123',
          status: 'APPLIED',
          appliedAt: '2025-01-12',
          aiScore: 85
        },
        {
          id: '2',
          jobId: '1',
          candidateName: 'Sarah Johnson',
          candidateEmail: 'sarah@email.com',
          candidatePhone: '+1-555-0124',
          status: 'SHORTLISTED',
          appliedAt: '2025-01-11',
          aiScore: 92
        },
        {
          id: '3',
          jobId: '2',
          candidateName: 'Mike Chen',
          candidateEmail: 'mike@email.com',
          candidatePhone: '+1-555-0125',
          status: 'INTERVIEW_SCHEDULED',
          appliedAt: '2025-01-09',
          aiScore: 78
        }
      ];
      setApplications(mockApplications);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
      setApplications([]);
    }
  };

  const handleCreateJob = async (data: any) => {
    try {
      // Mock API call - replace with actual implementation
      console.log('Creating job posting:', data);
      setDialogOpen(false);
      reset();
      fetchJobPostings();
    } catch (error: any) {
      console.error('Failed to create job posting:', error);
      alert(error.response?.data?.message || 'Failed to create job posting');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'OPEN':
        return <Badge className="bg-green-100 text-green-800">Open</Badge>;
      case 'CLOSED':
        return <Badge className="bg-gray-100 text-gray-800">Closed</Badge>;
      case 'ON_HOLD':
        return <Badge className="bg-yellow-100 text-yellow-800">On Hold</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getApplicationStatusBadge = (status: string) => {
    switch (status) {
      case 'APPLIED':
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Applied</Badge>;
      case 'SHORTLISTED':
        return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Shortlisted</Badge>;
      case 'INTERVIEW_SCHEDULED':
        return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">Interview Scheduled</Badge>;
      case 'REJECTED':
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Recruitment</h1>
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
          <h1 className="text-3xl font-bold text-gray-900">Recruitment</h1>
          <p className="text-gray-600 mt-1">Manage job postings and candidate applications</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="bg-[#FF6F3C] hover:bg-[#e55a2b]">
          <Plus className="h-4 w-4 mr-2" />
          Post New Job
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Briefcase className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Jobs</p>
                <p className="text-2xl font-bold text-gray-900">{jobPostings.filter(j => j.status === 'OPEN').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900">{applications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Star className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Shortlisted</p>
                <p className="text-2xl font-bold text-gray-900">{applications.filter(a => a.status === 'SHORTLISTED').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Interviews This Week</p>
                <p className="text-2xl font-bold text-gray-900">{applications.filter(a => a.status === 'INTERVIEW_SCHEDULED').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Job Postings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Job Postings
          </CardTitle>
          <CardDescription>
            Manage all job postings and their applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job Title</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Applications</TableHead>
                  <TableHead>Posted Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobPostings.map((job) => (
                  <motion.tr
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hover:bg-gray-50"
                  >
                    <TableCell className="font-medium">{job.title}</TableCell>
                    <TableCell>{job.department}</TableCell>
                    <TableCell>{job.location}</TableCell>
                    <TableCell>{job.employmentType}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{job.applicationsCount}</Badge>
                    </TableCell>
                    <TableCell>{format(new Date(job.postedAt), 'MMM dd, yyyy')}</TableCell>
                    <TableCell>{getStatusBadge(job.status)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View Applications
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="h-4 w-4 mr-2" />
                            Edit Job
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            Close Job
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Recent Applications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Recent Applications
          </CardTitle>
          <CardDescription>
            Latest candidate applications with AI screening scores
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidate</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>AI Score</TableHead>
                  <TableHead>Applied Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((app) => (
                  <motion.tr
                    key={app.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hover:bg-gray-50"
                  >
                    <TableCell className="font-medium">{app.candidateName}</TableCell>
                    <TableCell>
                      {jobPostings.find(j => j.id === app.jobId)?.title || 'Unknown'}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{app.candidateEmail}</p>
                        <p className="text-xs text-gray-500">{app.candidatePhone}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      {app.aiScore && (
                        <Badge className={app.aiScore >= 80 ? 'bg-green-100 text-green-800' : app.aiScore >= 60 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}>
                          {app.aiScore}%
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>{format(new Date(app.appliedAt), 'MMM dd, yyyy')}</TableCell>
                    <TableCell>{getApplicationStatusBadge(app.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          Review
                        </Button>
                        <Button size="sm" className="bg-[#FF6F3C] hover:bg-[#e55a2b]">
                          Schedule
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Create Job Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Job Posting</DialogTitle>
            <DialogDescription>
              Post a new job opening to attract qualified candidates
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(handleCreateJob)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title</Label>
                <Input id="title" {...register('title')} placeholder="e.g. Senior Software Engineer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Select onValueChange={(value) => setValue('department', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Product">Product</SelectItem>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" {...register('location')} placeholder="e.g. San Francisco, CA" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="employmentType">Employment Type</Label>
                <Select onValueChange={(value) => setValue('employmentType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full-time">Full-time</SelectItem>
                    <SelectItem value="Part-time">Part-time</SelectItem>
                    <SelectItem value="Contract">Contract</SelectItem>
                    <SelectItem value="Internship">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Job Description</Label>
              <textarea
                id="description"
                {...register('description')}
                className="w-full p-3 border border-gray-200 rounded-md"
                rows={4}
                placeholder="Describe the role, responsibilities, and requirements..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="requirements">Requirements</Label>
              <textarea
                id="requirements"
                {...register('requirements')}
                className="w-full p-3 border border-gray-200 rounded-md"
                rows={3}
                placeholder="List the required skills, experience, and qualifications..."
              />
            </div>

            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-[#FF6F3C] hover:bg-[#e55a2b]">
                Create Job Posting
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
