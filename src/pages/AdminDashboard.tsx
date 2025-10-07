import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Workflow,
  FileText,
  Zap,
  Calendar,
  MoreVertical
} from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();
  
  const stats = [
    { label: "Active Onboardings", value: "12", icon: Users, trend: "+3 this week", color: "text-primary" },
    { label: "Pending Tasks", value: "47", icon: Clock, trend: "-5 from last week", color: "text-warning" },
    { label: "Completed", value: "156", icon: CheckCircle2, trend: "+12 this month", color: "text-accent" },
    { label: "Avg. Time", value: "4.2d", icon: TrendingUp, trend: "30% faster", color: "text-secondary" },
  ];

  const onboardings = [
    {
      id: 1,
      company: "Acme Corporation",
      contact: "John Smith",
      projectType: "Software Development",
      status: "active",
      progress: 65,
      startDate: "2025-01-15",
      tasks: { total: 12, completed: 8 }
    },
    {
      id: 2,
      company: "TechStart Inc.",
      contact: "Sarah Johnson",
      projectType: "Consulting Services",
      status: "active",
      progress: 30,
      startDate: "2025-01-18",
      tasks: { total: 15, completed: 5 }
    },
    {
      id: 3,
      company: "Global Ventures",
      contact: "Michael Chen",
      projectType: "Marketing Campaign",
      status: "pending",
      progress: 10,
      startDate: "2025-01-20",
      tasks: { total: 10, completed: 1 }
    }
  ];

  const recentActivities = [
    { type: "workflow", message: "Trello board created for Acme Corporation", time: "5 min ago" },
    { type: "file", message: "Documents classified for TechStart Inc.", time: "12 min ago" },
    { type: "task", message: "Kickoff meeting scheduled with Global Ventures", time: "1 hour ago" },
    { type: "workflow", message: "Welcome email sent to Acme Corporation", time: "2 hours ago" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-accent/10 text-accent border-accent/20";
      case "pending": return "bg-warning/10 text-warning border-warning/20";
      case "completed": return "bg-primary/10 text-primary border-primary/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/")} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1">
              <Zap className="w-3 h-3" />
              Admin Dashboard
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Monitor and manage all client onboarding workflows</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.trend}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active Onboardings */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Active Onboardings</CardTitle>
                    <CardDescription>Currently in progress</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all">
                  <TabsList className="mb-4">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="active">Active</TabsTrigger>
                    <TabsTrigger value="pending">Pending</TabsTrigger>
                  </TabsList>
                  <TabsContent value="all" className="space-y-4">
                    {onboardings.map((onboarding) => (
                      <Card key={onboarding.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold">{onboarding.company}</h3>
                                <Badge variant="outline" className={getStatusColor(onboarding.status)}>
                                  {onboarding.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Contact: {onboarding.contact} • {onboarding.projectType}
                              </p>
                            </div>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="font-medium">{onboarding.progress}%</span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-primary to-secondary transition-all"
                                style={{ width: `${onboarding.progress}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-4 pt-4 border-t">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {onboarding.startDate}
                              </div>
                              <div className="flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4" />
                                {onboarding.tasks.completed}/{onboarding.tasks.total} tasks
                              </div>
                            </div>
                            <Button variant="outline" size="sm">View Details</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest workflow updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        {activity.type === "workflow" && <Workflow className="w-4 h-4 text-primary" />}
                        {activity.type === "file" && <FileText className="w-4 h-4 text-primary" />}
                        {activity.type === "task" && <CheckCircle2 className="w-4 h-4 text-primary" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">{activity.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card className="bg-gradient-to-br from-secondary/10 to-primary/10 border-secondary/20">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-secondary" />
                  </div>
                  <CardTitle className="text-lg">AI Insights</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-warning mt-0.5" />
                  <p className="text-sm">3 onboardings need attention this week</p>
                </div>
                <div className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-accent mt-0.5" />
                  <p className="text-sm">Completion rate up 15% this month</p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                  <p className="text-sm">All workflows running smoothly</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
