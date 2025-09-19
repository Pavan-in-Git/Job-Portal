import { useState, useEffect } from "react";
import { Star, TrendingUp, CheckCircle, AlertTriangle, Lightbulb, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface JobMatch {
  id: number;
  title: string;
  company: string;
  matchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  explanation: string;
  recommendation: string;
}

const Matches = () => {
  const [matches, setMatches] = useState<JobMatch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate LLM analysis and matching
    const generateMatches = async () => {
      // Mock LLM analysis results
      const mockMatches: JobMatch[] = [
        {
          id: 1,
          title: "Senior Frontend Developer",
          company: "TechCorp Inc.",
          matchScore: 92,
          matchingSkills: ["React", "TypeScript", "JavaScript", "CSS", "Git", "Agile"],
          missingSkills: ["GraphQL", "Next.js"],
          explanation: "Excellent match based on your extensive React and TypeScript experience. Your 3+ years of frontend development aligns perfectly with the senior-level requirements.",
          recommendation: "This role is an ideal next step in your career. Consider highlighting your performance optimization achievements in your application."
        },
        {
          id: 2,
          title: "Full Stack Developer",
          company: "InnovateHub",
          matchScore: 87,
          matchingSkills: ["JavaScript", "React", "Node.js", "Git", "Problem Solving"],
          missingSkills: ["MongoDB", "Docker", "Kubernetes"],
          explanation: "Strong match with your frontend skills and some backend exposure. Your JavaScript expertise is highly valuable for this full-stack position.",
          recommendation: "Consider taking a MongoDB course to strengthen your database skills before applying."
        },
        {
          id: 3,
          title: "Frontend Engineer",
          company: "WebSolutions LLC",
          matchScore: 78,
          matchingSkills: ["React", "JavaScript", "CSS", "HTML", "Communication"],
          missingSkills: ["Vue.js", "Testing Frameworks", "CI/CD"],
          explanation: "Good match for your core skills, though the role requires Vue.js experience which you haven't worked with extensively.",
          recommendation: "Your React experience translates well to Vue.js. A quick Vue.js tutorial would significantly boost your application."
        },
        {
          id: 4,
          title: "UI/UX Developer",
          company: "DesignFirst Co.",
          matchScore: 65,
          matchingSkills: ["CSS", "HTML", "JavaScript", "Responsive Design"],
          missingSkills: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping"],
          explanation: "Partial match with your technical skills, but lacks the design-focused experience and tools knowledge required for this role.",
          recommendation: "This would be a career pivot. Consider building a design portfolio and learning Figma before applying."
        }
      ];

      // Simulate API delay
      setTimeout(() => {
        setMatches(mockMatches);
        setLoading(false);
      }, 1500);
    };

    generateMatches();
  }, []);

  const getMatchScoreColor = (score: number) => {
    if (score >= 80) return "match-score-high";
    if (score >= 60) return "match-score-medium";
    return "match-score-low";
  };

  const getMatchScoreIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="h-5 w-5" />;
    if (score >= 60) return <TrendingUp className="h-5 w-5" />;
    return <AlertTriangle className="h-5 w-5" />;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 rounded-full">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-primary font-medium">AI is analyzing your profile...</span>
            </div>
          </div>
          <div className="animate-pulse space-y-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-64 bg-muted rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Your Job Matches</h1>
          <p className="text-muted-foreground text-lg">
            AI-powered recommendations based on your skills and experience
          </p>
        </div>

        <div className="grid gap-6">
          {matches.map((match) => (
            <Card key={match.id} className="job-card">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{match.title}</h3>
                    <p className="text-muted-foreground">{match.company}</p>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className={`px-4 py-2 rounded-full border flex items-center gap-2 ${getMatchScoreColor(match.matchScore)}`}>
                      {getMatchScoreIcon(match.matchScore)}
                      <span className="font-semibold">{match.matchScore}% Match</span>
                    </div>
                    <Button>
                      Apply Now <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </div>

                {/* Match Score Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Match Score</span>
                    <span className="text-muted-foreground">{match.matchScore}/100</span>
                  </div>
                  <Progress value={match.matchScore} className="h-2" />
                </div>

                {/* Skills Analysis */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-success mb-3 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Matching Skills ({match.matchingSkills.length})
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {match.matchingSkills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="bg-success/10 text-success border-success/20">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-warning mb-3 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Skills to Develop ({match.missingSkills.length})
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {match.missingSkills.map((skill) => (
                        <Badge key={skill} variant="outline" className="border-warning/30 text-warning">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Analysis */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Star className="h-4 w-4 text-primary" />
                      AI Analysis
                    </h4>
                    <p className="text-muted-foreground">{match.explanation}</p>
                  </div>
                  
                  <div className="bg-accent/10 rounded-lg p-4 border border-accent/20">
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-accent">
                      <Lightbulb className="h-4 w-4" />
                      Recommendation
                    </h4>
                    <p className="text-accent-foreground">{match.recommendation}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {matches.length === 0 && (
          <div className="text-center py-12">
            <Star className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No matches found</h3>
            <p className="text-muted-foreground">
              Upload your resume first to get personalized job recommendations.
            </p>
            <Button className="mt-4" onClick={() => window.location.href = "/upload"}>
              Upload Resume
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Matches;