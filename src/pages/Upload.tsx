import { useState, useCallback } from "react";
import { Upload as UploadIcon, FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Upload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle");
  const { toast } = useToast();

  const handleFileSelect = useCallback((selectedFile: File) => {
    if (selectedFile.type !== "application/pdf") {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF file only.",
        variant: "destructive",
      });
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
      toast({
        title: "File too large",
        description: "Please upload a file smaller than 5MB.",
        variant: "destructive",
      });
      return;
    }

    setFile(selectedFile);
    setUploadStatus("idle");
    setExtractedText("");
  }, [toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  }, [handleFileSelect]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  const extractTextFromPDF = async (file: File): Promise<string> => {
    // Simulate PDF text extraction - in real implementation, you'd use a PDF parsing library
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockText = `John Doe
Software Engineer

EXPERIENCE
Senior Frontend Developer | TechCorp Inc. | 2021-2024
• Led development of React-based web applications serving 100k+ users
• Implemented responsive designs using TypeScript, Tailwind CSS, and modern frameworks
• Collaborated with cross-functional teams to deliver high-quality software solutions
• Optimized application performance, reducing load times by 40%

Frontend Developer | WebSolutions LLC | 2019-2021
• Developed interactive user interfaces using React, JavaScript, and CSS
• Worked with RESTful APIs and integrated third-party services
• Participated in agile development processes and code reviews

SKILLS
• Programming Languages: JavaScript, TypeScript, Python, HTML, CSS
• Frameworks & Libraries: React, Vue.js, Node.js, Express.js
• Tools & Technologies: Git, Docker, AWS, MongoDB, PostgreSQL
• Soft Skills: Team Leadership, Problem Solving, Communication

EDUCATION
Bachelor of Science in Computer Science
University of Technology | 2015-2019`;
        resolve(mockText);
      }, 2000);
    });
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    try {
      // Extract text from PDF
      const text = await extractTextFromPDF(file);
      setExtractedText(text);
      setUploadStatus("success");
      
      toast({
        title: "Resume uploaded successfully!",
        description: "Text has been extracted and is ready for analysis.",
      });
    } catch (error) {
      setUploadStatus("error");
      toast({
        title: "Upload failed",
        description: "There was an error processing your resume. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Upload Your Resume</h1>
          <p className="text-muted-foreground text-lg">
            Upload your resume to get AI-powered job recommendations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="p-8 rounded-lg border border-border">
            <div className="text-center">
              <UploadIcon className="h-16 w-16 mx-auto text-primary mb-4" />
              <h2 className="text-xl font-semibold mb-2">Upload Resume</h2>
              <p className="text-muted-foreground mb-6">
                Drag and drop your PDF resume or click to browse
              </p>

              <div
                className="border-2 border-dashed border-border rounded-lg p-8 transition-colors hover:border-primary/50 cursor-pointer"
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => document.getElementById("file-input")?.click()}
              >
                <input
                  id="file-input"
                  type="file"
                  accept=".pdf"
                  onChange={handleFileInput}
                  className="hidden"
                />
                
                {file ? (
                  <div className="space-y-3">
                    <FileText className="h-12 w-12 mx-auto text-primary" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    
                    {uploadStatus === "success" && (
                      <div className="flex items-center justify-center gap-2 text-success">
                        <CheckCircle className="h-5 w-5" />
                        <span>Processed successfully</span>
                      </div>
                    )}
                    
                    {uploadStatus === "error" && (
                      <div className="flex items-center justify-center gap-2 text-destructive">
                        <AlertCircle className="h-5 w-5" />
                        <span>Processing failed</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <UploadIcon className="h-12 w-12 mx-auto text-muted-foreground" />
                    <p className="text-muted-foreground">
                      Drop your resume here or click to browse
                    </p>
                    <p className="text-sm text-muted-foreground">
                      PDF files up to 5MB
                    </p>
                  </div>
                )}
              </div>

              {file && uploadStatus !== "success" && (
                <Button 
                  onClick={handleUpload}
                  disabled={uploading}
                  className="mt-4 w-full rounded-md bg-primary text-primary-foreground hover:bg-primary-hover"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Process Resume"
                  )}
                </Button>
              )}
            </div>
          </Card>

          {/* Extracted Text Preview */}
          <Card className="p-8 rounded-lg border border-border">
            <h2 className="text-xl font-semibold mb-4">Extracted Text</h2>
            {extractedText ? (
              <div className="space-y-4">
                <div className="bg-muted rounded-lg p-4 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm font-mono">
                    {extractedText}
                  </pre>
                </div>
                <Button className="w-full rounded-md bg-primary text-primary-foreground hover:bg-primary-hover" onClick={() => {
                  // Navigate to matching results
                  window.location.href = "/matches";
                }}>
                  Find Job Matches
                </Button>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>Upload and process your resume to see extracted text here</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Upload;