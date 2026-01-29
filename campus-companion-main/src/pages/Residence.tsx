import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Home, CheckCircle, Bed, Users, Wifi, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";

const residenceOptions = [
  {
    id: "block-a",
    name: "Block A - Standard",
    description: "Single room with shared bathroom",
    price: "R2,500/month",
    amenities: ["WiFi", "Study Desk", "Shared Kitchen"],
  },
  {
    id: "block-b",
    name: "Block B - Premium",
    description: "Single room with private bathroom",
    price: "R3,500/month",
    amenities: ["WiFi", "Study Desk", "Private Bathroom", "Mini Fridge"],
  },
  {
    id: "block-c",
    name: "Block C - Shared",
    description: "Shared room (2 students)",
    price: "R1,800/month",
    amenities: ["WiFi", "Study Desk", "Shared Bathroom", "Shared Kitchen"],
  },
];

export default function Residence() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    selectedResidence: "",
    mealPlan: "",
    moveInDate: "",
    specialRequirements: "",
    agreeToTerms: false,
    emergencyContact: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.selectedResidence || !formData.mealPlan || !formData.agreeToTerms) {
      toast.error("Please fill in all required fields and agree to the terms");
      return;
    }

    setSubmitted(true);
    toast.success("Residence application submitted!");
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
              Residence Application Submitted!
            </h2>
            <p className="text-muted-foreground mb-6">
              Your residence application has been received. We'll notify you once a decision has been made.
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
          title="Apply for Residence"
          description="Secure your accommodation for the upcoming academic year. Choose from our available residence options."
          icon={<Home className="h-6 w-6 text-primary-foreground" />}
        />

        <form onSubmit={handleSubmit} className="max-w-4xl">
          {/* Residence Options */}
          <Card className="shadow-card border-border mb-6 animate-slide-up">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <Bed className="h-5 w-5" /> Select Your Residence
              </CardTitle>
              <CardDescription>Choose the accommodation that best suits your needs.</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.selectedResidence}
                onValueChange={(value) => setFormData({ ...formData, selectedResidence: value })}
                className="space-y-4"
              >
                {residenceOptions.map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      formData.selectedResidence === option.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <RadioGroupItem value={option.id} className="mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-foreground">{option.name}</h4>
                        <span className="font-display font-bold text-primary">{option.price}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{option.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {option.amenities.map((amenity) => (
                          <span
                            key={amenity}
                            className="inline-flex items-center gap-1 text-xs px-2 py-1 bg-secondary rounded-full text-secondary-foreground"
                          >
                            {amenity === "WiFi" && <Wifi className="h-3 w-3" />}
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </label>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Additional Details */}
          <Card className="shadow-card border-border mb-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <UtensilsCrossed className="h-5 w-5" /> Additional Options
              </CardTitle>
              <CardDescription>Select your meal plan and provide additional details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="mealPlan">Meal Plan *</Label>
                  <Select
                    value={formData.mealPlan}
                    onValueChange={(value) => setFormData({ ...formData, mealPlan: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a meal plan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No Meal Plan</SelectItem>
                      <SelectItem value="basic">Basic (Breakfast Only) - R800/month</SelectItem>
                      <SelectItem value="standard">Standard (Breakfast + Dinner) - R1,500/month</SelectItem>
                      <SelectItem value="full">Full Board (3 Meals) - R2,200/month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="moveInDate">Preferred Move-in Date</Label>
                  <Input
                    id="moveInDate"
                    type="date"
                    value={formData.moveInDate}
                    onChange={(e) => setFormData({ ...formData, moveInDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact</Label>
                <Input
                  id="emergencyContact"
                  placeholder="Name - Phone Number"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialRequirements">Special Requirements or Requests</Label>
                <Textarea
                  id="specialRequirements"
                  placeholder="Any special needs, medical conditions, or preferences..."
                  value={formData.specialRequirements}
                  onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Terms and Submit */}
          <Card className="shadow-card border-border animate-slide-up" style={{ animationDelay: "200ms" }}>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3 mb-6">
                <Checkbox
                  id="terms"
                  checked={formData.agreeToTerms}
                  onCheckedChange={(checked) => setFormData({ ...formData, agreeToTerms: checked as boolean })}
                />
                <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                  I agree to the residence terms and conditions, including the payment schedule and house rules. 
                  I understand that this application is subject to availability and approval. *
                </label>
              </div>

              <div className="flex gap-4">
                <Button type="submit" variant="hero" size="lg">
                  Submit Application
                </Button>
                <Button type="button" variant="outline" size="lg" onClick={() => setFormData({
                  selectedResidence: "",
                  mealPlan: "",
                  moveInDate: "",
                  specialRequirements: "",
                  agreeToTerms: false,
                  emergencyContact: "",
                })}>
                  Clear Form
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </Layout>
  );
}
