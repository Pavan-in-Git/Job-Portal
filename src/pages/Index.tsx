import { useState } from "react";
import { Briefcase, Upload as UploadIcon, Star, ArrowRight, CheckCircle, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Jobs from "./Jobs";
import Upload from "./Upload";
import Matches from "./Matches";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "jobs":
        return <Jobs />;
      case "upload":
        return <Upload />;
      case "matches":
        return <Matches />;
      default:
        return <HomePage onTabChange={setActiveTab} />;
    }
  };

  if (activeTab !== "home") {
    return (
      <div className="min-h-screen bg-background">
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        {renderContent()}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      {renderContent()}
    </div>
  );
};

const HomePage = ({ onTabChange }: { onTabChange: (tab: string) => void }) => {
  const features = [
    {
      icon: Zap,
      title: "AI-Powered Matching",
      description: "Advanced LLM analysis to match your skills with the perfect job opportunities"
    },
    {
      icon: CheckCircle,
      title: "Smart Resume Analysis",
      description: "Automatically extract and analyze skills from your PDF resume"
    },
    {
      icon: Users,
      title: "Personalized Recommendations",
      description: "Get detailed explanations and improvement suggestions for each match"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Upload Resume",
      description: "Upload your PDF resume for AI analysis",
      action: () => onTabChange("upload")
    },
    {
      number: "02", 
      title: "Browse Jobs",
      description: "Explore available job opportunities",
      action: () => onTabChange("jobs")
    },
    {
      number: "03",
      title: "Get Matches",
      description: "View AI-powered job recommendations",
      action: () => onTabChange("matches")
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="hero-section py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Find Your Perfect Job
            <br />
            <span className="bg-gradient-to-r from-white/90 to-white bg-clip-text text-transparent">
              with AI Power
            </span>
          </h1>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Upload your resume and let our advanced LLM technology match you with the best job opportunities based on your skills and experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 font-semibold"
              onClick={() => onTabChange("upload")}
            >
              <UploadIcon className="h-5 w-5 mr-2" />
              Upload Resume
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => onTabChange("jobs")}
            >
              Browse Jobs
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose JobMatch AI?</h2>
            <p className="text-muted-foreground text-lg">
              Cutting-edge technology meets personalized job matching
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-8 text-center hover:shadow-lg transition-all duration-200">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">
              Get matched with your ideal job in three simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <Card key={index} className="p-8 text-center group cursor-pointer hover:shadow-lg transition-all duration-200" onClick={step.action}>
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted-foreground mb-6">{step.description}</p>
                <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Get Started
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Find Your Dream Job?</h2>
          <p className="text-xl opacity-90 mb-8">
            Join thousands of professionals who found their perfect match with our AI technology
          </p>
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 font-semibold"
            onClick={() => onTabChange("upload")}
          >
            <UploadIcon className="h-5 w-5 mr-2" />
            Start Your Journey
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;