import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardCheck, BookOpen, Home, Calendar, FileText } from "lucide-react";

// Mock data - in a real app, this would come from an API
const applications = [
  {
    id: "APP-2024-001",
    type: "Course Application",
    title: "Computer Science Fundamentals",
    submittedDate: "2024-01-15",
    status: "approved" as const,
    icon: <BookOpen className="h-5 w-5" />,
    notes: "Congratulations! You've been accepted.",
  },
  {
    id: "APP-2024-002",
    type: "Residence Application",
    title: "Campus Residence - Block A",
    submittedDate: "2024-01-20",
    status: "in-review" as const,
    icon: <Home className="h-5 w-5" />,
    notes: "Your application is being reviewed by the housing committee.",
  },
  {
    id: "APP-2024-003",
    type: "Course Application",
    title: "Advanced Mathematics",
    submittedDate: "2024-01-25",
    status: "pending" as const,
    icon: <BookOpen className="h-5 w-5" />,
    notes: "Awaiting document verification.",
  },
];

export default function Status() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <PageHeader
          title="Application Status"
          description="Track the progress of all your submitted applications in one place."
          icon={<ClipboardCheck className="h-6 w-6 text-primary-foreground" />}
        />

        <div className="space-y-4 max-w-3xl">
          {applications.map((app, index) => (
            <Card
              key={app.id}
              className="shadow-card border-border hover:shadow-medium transition-shadow duration-200 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary">
                      {app.icon}
                    </div>
                    <div>
                      <CardTitle className="font-display text-lg">{app.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <FileText className="h-3.5 w-3.5" />
                        {app.type}
                        <span className="text-border">•</span>
                        <span>{app.id}</span>
                      </CardDescription>
                    </div>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Submitted: {new Date(app.submittedDate).toLocaleDateString('en-ZA', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}</span>
                  </div>
                  <p className="text-muted-foreground italic">{app.notes}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {applications.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
              <ClipboardCheck className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              No Applications Yet
            </h3>
            <p className="text-muted-foreground">
              You haven't submitted any applications. Start by applying for a course!
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
