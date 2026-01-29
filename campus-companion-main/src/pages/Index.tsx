import { Layout } from "@/components/layout/Layout";
import { FeatureCard } from "@/components/shared/FeatureCard";
import { BookOpen, ClipboardCheck, User, Home, GraduationCap } from "lucide-react";

const features = [
  {
    title: "Apply for a Course",
    description: "Browse our available courses and submit your application to start your learning journey.",
    icon: <BookOpen className="h-7 w-7" />,
    href: "/apply-course",
    accentColor: "primary" as const,
  },
  {
    title: "Check Your Status",
    description: "Track the progress of your course and residence applications in real-time.",
    icon: <ClipboardCheck className="h-7 w-7" />,
    href: "/status",
    accentColor: "success" as const,
  },
  {
    title: "My Profile",
    description: "Update your personal details, contact information, and academic records.",
    icon: <User className="h-7 w-7" />,
    href: "/profile",
    accentColor: "accent" as const,
  },
  {
    title: "Apply for Residence",
    description: "Submit your residence application and secure your accommodation for the academic year.",
    icon: <Home className="h-7 w-7" />,
    href: "/residence",
    accentColor: "warning" as const,
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <GraduationCap className="h-5 w-5 text-primary" />
              <span className="text-primary font-medium text-sm">Welcome to StudentHub</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Your Gateway to
              <span className="block text-primary">Academic Success</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Manage your educational journey with ease. Apply for courses, track your applications, 
              and stay connected with your academic life all in one place.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={feature.title} style={{ animationDelay: `${index * 100}ms` }}>
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 pb-20">
        <div className="bg-card rounded-3xl shadow-medium border border-border p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "50+", label: "Courses Available" },
              { value: "2,000+", label: "Active Students" },
              { value: "95%", label: "Success Rate" },
              { value: "24/7", label: "Support Available" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
