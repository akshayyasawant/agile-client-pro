import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock, FileText, Calendar, Download, Upload, Zap, Loader } from "lucide-react";
import { useState, useRef } from "react";

const ClientPortal = () => {
  const navigate = useNavigate();
  const [uploadedPDF, setUploadedPDF] = useState<string | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [predictedTasks, setPredictedTasks] = useState<{
    stage: string;
    tasks: string[];
    estimatedDays?: number;
  }[] | null>(null);

  const handlePDFUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setUploadedPDF(file.name);
      setPdfFile(file);
      setPredictedTasks(null);
      setError(null);
    } else {
      setError("Please upload a valid PDF file.");
    }
  };

  const predictTasks = async () => {
    if (!pdfFile) {
      setError("No file to predict.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", pdfFile, pdfFile.name);

      const res = await fetch("/api/predict-tasks", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Prediction API returned an error");
      }

      const data = await res.json();
      // expect data to be { stages: [{ stage: '', tasks: [..] }, ... ] }
      setPredictedTasks(data.stages || data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to predict tasks");
    } finally {
      setIsLoading(false);
    }
  }; 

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

        {/* Project Task Prediction */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-warning" />
              AI Project Task Prediction
            </CardTitle>
            <CardDescription>Upload your project description PDF to predict tasks for each project stage</CardDescription>
          </CardHeader>
          <CardContent>
            {error && <p className="text-sm text-destructive mb-4">{error}</p>}
            {!uploadedPDF ? (
              <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg p-8 text-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Upload className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm mb-1">Upload Project Description</p>
                    <p className="text-xs text-muted-foreground">PDF format only</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Choose PDF
                  </Button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  onChange={handlePDFUpload}
                  className="hidden"
                />
              </div>
            ) : (
              <>
                <div className="mb-6 p-4 bg-accent/10 border border-accent/20 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-accent" />
                    <div>
                      <p className="font-medium text-sm">{uploadedPDF}</p>
                      <p className="text-xs text-muted-foreground">Ready for analysis</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setUploadedPDF(null);
                        setPdfFile(null);
                        setPredictedTasks(null);
                        setError(null);
                      }}
                    >
                      Clear
                    </Button>
                    {!isLoading && !predictedTasks && (
                      <Button size="sm" onClick={predictTasks}>
                        Predict Tasks
                      </Button>
                    )}
                  </div>
                </div>
                {error && (
                  <p className="text-sm text-destructive mb-4">{error}</p>
                )}
                {isLoading ? (
                  <div className="flex items-center justify-center py-12 gap-2">
                    <Loader className="w-5 h-5 text-primary animate-spin" />
                    <p className="text-muted-foreground">Analyzing project description and predicting tasks...</p>
                  </div>
                ) : predictedTasks ? (
                  <div className="space-y-4">
                    <p className="text-sm font-medium text-muted-foreground mb-4">
                      Predicted Project Timeline: {predictedTasks.reduce((sum, stage) => sum + (stage.estimatedDays || 0), 0)} days
                    </p>
                    {predictedTasks.map((stage, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-sm">{stage.stage}</h4>
                          {stage.estimatedDays !== undefined && (
                            <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/20">
                              ~{stage.estimatedDays} days
                            </Badge>
                          )}
                        </div>
                        <ul className="space-y-2">
                          {stage.tasks.map((task, taskIndex) => (
                            <li key={taskIndex} className="flex items-start gap-2 text-sm">
                              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                              <span className="text-muted-foreground">{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </>
            )}
          </CardContent>
        </Card>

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
