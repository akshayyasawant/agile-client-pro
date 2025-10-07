import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock, FileText, Calendar, Download } from "lucide-react";

const ClientPortal = () => {
  const navigate = useNavigate();

  const milestones = [
    { title: "Initial Setup", status: "completed", date: "Jan 15, 2025" },
    { title: "Document Review", status: "completed", date: "Jan 16, 2025" },
    { title: "Project Board Creation", status: "in-progress", date: "Jan 18, 2025" },
    { title: "Team Onboarding", status: "pending", date: "Jan 22, 2025" },
    { title: "Kickoff Meeting", status: "pending", date: "Jan 25, 2025" },
  ];

  const documents = [
    { name: "Contract Agreement.pdf", uploadedDate: "Jan 15, 2025", status: "Approved" },
    { name: "Project Scope.docx", uploadedDate: "Jan 15, 2025", status: "Under Review" },
    { name: "Brand Guidelines.pdf", uploadedDate: "Jan 16, 2025", status: "Approved" },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-accent" />;
      case "in-progress":
        return <Clock className="w-5 h-5 text-warning" />;
      default:
        return <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-accent/10 text-accent border-accent/20";
      case "in-progress":
        return "bg-warning/10 text-warning border-warning/20";
      default:
        return "bg-muted text-muted-foreground border-border";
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
          <Badge variant="secondary">Client Portal</Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome, Acme Corporation!</h1>
          <p className="text-muted-foreground">Track your onboarding progress and access important documents</p>
        </div>

        {/* Progress Overview */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Onboarding Progress</CardTitle>
                <CardDescription>You're 40% through the process</CardDescription>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">40%</div>
                <p className="text-xs text-muted-foreground">2 of 5 completed</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={40} className="mb-4" />
            <p className="text-sm text-muted-foreground">
              Expected completion: <span className="font-medium text-foreground">Jan 25, 2025</span>
            </p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Milestones */}
          <Card>
            <CardHeader>
              <CardTitle>Milestones</CardTitle>
              <CardDescription>Your onboarding journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1">{getStatusIcon(milestone.status)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="font-medium text-sm">{milestone.title}</h4>
                        <Badge variant="outline" className={`text-xs ${getStatusColor(milestone.status)}`}>
                          {milestone.status.replace("-", " ")}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {milestone.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Documents */}
          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
              <CardDescription>Your uploaded files</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {documents.map((doc, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{doc.name}</h4>
                      <p className="text-xs text-muted-foreground">{doc.uploadedDate}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="outline" 
                        className={doc.status === "Approved" 
                          ? "bg-accent/10 text-accent border-accent/20" 
                          : "bg-warning/10 text-warning border-warning/20"
                        }
                      >
                        {doc.status}
                      </Badge>
                      <Button variant="ghost" size="icon">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                Upload More Documents
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Next Steps */}
        <Card className="mt-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
            <CardDescription>What's happening next</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Review project board</p>
                  <p className="text-sm text-muted-foreground">
                    Your Trello board has been created. We'll send you an invite shortly.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-warning mt-0.5" />
                <div>
                  <p className="font-medium">Schedule kickoff meeting</p>
                  <p className="text-sm text-muted-foreground">
                    You'll receive a Zoom invite for Jan 25 at 10:00 AM EST.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClientPortal;
