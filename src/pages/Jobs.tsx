import { useState, useEffect } from "react";
import { Search, MapPin, Building2, Filter, Briefcase } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  salary?: string;
  type: string;
}

const Jobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Transform JSON placeholder data into job listings
    const fetchJobs = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const posts = await response.json();
        
        const jobTitles = [
          "Senior Frontend Developer", "Backend Engineer", "Full Stack Developer",
          "Data Scientist", "DevOps Engineer", "Product Manager", "UX Designer",
          "Software Engineer", "Machine Learning Engineer", "Systems Architect"
        ];
        
        const companies = [
          "TechCorp", "InnovateHub", "DataFlow Systems", "CloudTech Solutions",
          "AI Dynamics", "WebCraft", "NextGen Software", "Digital Pioneers"
        ];
        
        const locations = [
          "San Francisco, CA", "New York, NY", "Seattle, WA", "Austin, TX",
          "Boston, MA", "Denver, CO", "Remote", "Los Angeles, CA"
        ];

        const transformedJobs = posts.slice(0, 20).map((post: any, index: number) => ({
          id: post.id,
          title: jobTitles[index % jobTitles.length],
          company: companies[index % companies.length],
          location: locations[index % locations.length],
          description: post.body.substring(0, 150) + "...",
          salary: `$${(80 + index * 5)}k - $${(120 + index * 8)}k`,
          type: index % 3 === 0 ? "Full-time" : index % 3 === 1 ? "Contract" : "Remote"
        }));
        
        setJobs(transformedJobs);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (locationFilter === "" || job.location.toLowerCase().includes(locationFilter.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-32 bg-muted rounded-xl"></div>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-40 bg-muted rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="hero-section py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Perfect Job Match
          </h1>
          <p className="text-xl opacity-90 mb-8">
            AI-powered job matching based on your skills and experience
          </p>
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search jobs by title, company, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/70"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Location"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/70 md:w-48"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">
            Available Jobs ({filteredJobs.length})
          </h2>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="grid gap-6">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="job-card group cursor-pointer">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex items-center gap-4 text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <Building2 className="h-4 w-4" />
                          {job.company}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-3">{job.description}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{job.type}</Badge>
                        {job.salary && (
                          <Badge variant="outline">{job.salary}</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <Button className="shrink-0">
                  View Details
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <Briefcase className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No jobs found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or location filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;