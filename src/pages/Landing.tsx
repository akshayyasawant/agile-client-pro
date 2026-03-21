import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  Workflow, 
  Zap, 
  Brain, 
  FileCheck, 
  Users, 
  BarChart3, 
  ArrowRight,
  CheckCircle2,
  Sparkles
} from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Workflow,
      title: "Smart Workflow Automation",
      description: "Automate onboarding tasks across Trello, ClickUp, Google Drive, and more with n8n-powered workflows."
    },
    {
      icon: Brain,
      title: "AI-Powered Intelligence",
      description: "Predict tasks, classify documents, and prioritize actions using advanced machine learning."
    },
    {
      icon: Zap,
      title: "Multi-Platform Integration",
      description: "Seamlessly connect with Slack, Gmail, Zoom, and 50+ other platforms."
    },
    {
      icon: FileCheck,
      title: "Smart Document Processing",
      description: "Auto-categorize and organize client documents with intelligent classification."
    },
    {
      icon: Users,
      title: "Client & Admin Portals",
      description: "Dedicated dashboards for clients to track progress and admins to manage workflows."
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Monitor onboarding metrics, task completion, and generate automated reports."
    }
  ];

  const integrations = [
    "Trello", "ClickUp", "Google Drive", "Slack", "Gmail", "Zoom", 
    "Asana", "Notion", "HubSpot", "Salesforce", "Dropbox", "Teams"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Workflow className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">AutoOnboard Pro</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#integrations" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Integrations</a>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => navigate("/admin")}>Admin Login</Button>
              <Button variant="ghost" onClick={() => navigate("/client")}>Client Login</Button>
            </div>
            <Button onClick={() => navigate("/onboard")}>Start Onboarding</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/20">
          <Sparkles className="w-3 h-3 mr-1" />
          AI-Powered Automation
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Client Onboarding,
          <br />
          Automated & Intelligent
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Transform your client onboarding process with AI-augmented workflows. 
          Automate tasks, predict needs, and integrate with 50+ platforms seamlessly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={() => navigate("/onboard")} className="text-lg group">
            Get Started
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate("/admin")}>
            View Demo Dashboard
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to automate and optimize your client onboarding process
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Integrations Section */}
      <section id="integrations" className="container mx-auto px-4 py-20 bg-muted/30 rounded-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">50+ Integrations</h2>
          <p className="text-muted-foreground">
            Connect with all your favorite tools and platforms
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {integrations.map((integration, index) => (
            <Badge key={index} variant="secondary" className="px-4 py-2 text-sm">
              {integration}
            </Badge>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Why AutoOnboard Pro?</h2>
            <div className="space-y-4">
              {[
                "Reduce onboarding time by 70%",
                "Eliminate manual data entry and repetitive tasks",
                "Ensure consistency across all client projects",
                "Scale your operations without adding headcount",
                "Gain insights with automated reporting",
                "Delight clients with seamless experiences"
              ].map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-2xl">Ready to Automate?</CardTitle>
              <CardDescription className="text-base">
                Start onboarding your first client in minutes
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Button size="lg" className="w-full" onClick={() => navigate("/onboard")}>
                Begin Onboarding Process
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>&copy; 2025 AutoOnboard Pro. Powered by n8n & AI.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
