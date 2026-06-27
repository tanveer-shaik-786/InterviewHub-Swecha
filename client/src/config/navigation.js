import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Calendar,
  Award,
  Users,
  BarChart,
  ClipboardCheck,
  CheckCircle,
  MessageSquare
} from 'lucide-react';

export const navigationConfig = {
  candidate: [
    { name: 'Dashboard', href: '/dashboard/candidate', icon: LayoutDashboard },
    { name: 'Jobs', href: '/dashboard/candidate/jobs', icon: Briefcase },
    { name: 'Applications', href: '/dashboard/candidate/applications', icon: FileText },
    { name: 'Interviews', href: '/dashboard/candidate/interviews', icon: Calendar },
    { name: 'Offers', href: '/dashboard/candidate/offers', icon: Award },
  ],
  hr: [
    { name: 'Dashboard', href: '/dashboard/hr', icon: LayoutDashboard },
    { name: 'Jobs', href: '/dashboard/hr/jobs', icon: Briefcase },
    { name: 'Candidates', href: '/dashboard/hr/candidates', icon: Users },
    { name: 'Interviews', href: '/dashboard/hr/interviews', icon: Calendar },
  ],
  interviewer: [
    { name: 'Dashboard', href: '/dashboard/interviewer', icon: LayoutDashboard },
    { name: 'Assigned Interviews', href: '/dashboard/interviewer/assigned', icon: Calendar },
    { name: 'Feedback', href: '/dashboard/interviewer/feedback', icon: MessageSquare },
  ],
  admin: [
    { name: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard },
    { name: 'Approvals', href: '/dashboard/admin/approvals', icon: ClipboardCheck },
    { name: 'Users', href: '/dashboard/admin/users', icon: Users },
    { name: 'Reports', href: '/dashboard/admin/reports', icon: BarChart },
  ]
};
