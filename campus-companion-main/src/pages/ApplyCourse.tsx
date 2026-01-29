import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const courses = [
  { id: "cs101", name: "Computer Science Fundamentals", duration: "4 years" },
  { id: "bus201", name: "Business Administration", duration: "3 years" },
  { id: "eng301", name: "Engineering", duration: "4 years" },
  { id: "med401", name: "Medicine", duration: "6 years" },
  { id: "law501", name: "Law", duration: "4 years" },
  { id: "art601", name: "Fine Arts", duration: "3 years" },
];

export default function ApplyCourse() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    previousEducation: "",
    motivation: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.course) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Simulate submission
    setSubmitted(true);
    toast.success("Application submitted successfully!");
  };

  if (submitted) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-lg mx-auto text-center animate-scale-in">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-success" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              Application Submitted!
            </h2>
            <p className="text-muted-foreground mb-6">
              Thank you for applying. We'll review your application and get back to you within 5-7 business days.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="outline">
              Submit Another Application
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <PageHeader
          title="Apply for a Course"
          description="Fill out the form below to submit your course application. All fields marked with * are required."
          icon={<BookOpen className="h-6 w-6 text-primary-foreground" />}
        />

        <div className="max-w-2xl">
          <Card className="shadow-card border-border">
            <CardHeader>
              <CardTitle className="font-display">Course Application Form</CardTitle>
              <CardDescription>
                Please provide accurate information to help us process your application.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+27 12 345 6789"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="course">Select Course *</Label>
                    <Select
                      value={formData.course}
                      onValueChange={(value) => setFormData({ ...formData, course: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a course" />
                      </SelectTrigger>
                      <SelectContent>
                        {courses.map((course) => (
                          <SelectItem key={course.id} value={course.id}>
                            {course.name} ({course.duration})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="previousEducation">Previous Education</Label>
                  <Input
                    id="previousEducation"
                    placeholder="e.g., High School Diploma, Bachelor's Degree"
                    value={formData.previousEducation}
                    onChange={(e) => setFormData({ ...formData, previousEducation: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="motivation">Why do you want to study this course?</Label>
                  <Textarea
                    id="motivation"
                    placeholder="Tell us about your motivation and goals..."
                    rows={4}
                    value={formData.motivation}
                    onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <Button type="submit" variant="hero" size="lg">
                    Submit Application
                  </Button>
                  <Button type="button" variant="outline" size="lg" onClick={() => setFormData({
                    fullName: "",
                    email: "",
                    phone: "",
                    course: "",
                    previousEducation: "",
                    motivation: "",
                  })}>
                    Clear Form
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
