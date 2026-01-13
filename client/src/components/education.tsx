import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* Education Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                <GraduationCap size={24} />
              </div>
              <h2 className="text-2xl font-heading font-bold">Education</h2>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">Bachelor’s in Business Administration (HR)</h3>
                <span className="text-sm font-medium bg-primary/10 text-primary px-2 py-1 rounded">2022 – 2025</span>
              </div>
              <div className="text-muted-foreground mb-4">Netaji Subhas University of Technology, Delhi</div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <span className="text-foreground">Grade:</span>
                <Badge variant="secondary">83.1%</Badge>
              </div>
            </div>
          </div>

          {/* Certifications Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                <Award size={24} />
              </div>
              <h2 className="text-2xl font-heading font-bold">Certifications & Languages</h2>
            </div>

            <div className="space-y-4">
              <div className="bg-card rounded-xl p-6 border border-border shadow-sm flex gap-4 items-start">
                <div className="mt-1">
                   <Award className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold">Associate Professional in Human Resources - International (aPHRi)</h3>
                  <p className="text-sm text-muted-foreground mt-1">HRCI (2025)</p>
                </div>
              </div>

              <div className="bg-card rounded-xl p-6 border border-border shadow-sm flex gap-4 items-start">
                <div className="mt-1">
                   <BookOpen className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold">UK Employment Law & Recruitment Diploma</h3>
                  <p className="text-sm text-muted-foreground mt-1">Udemy (Ongoing)</p>
                </div>
              </div>

              {/* Languages */}
              <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                 <h3 className="font-bold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Languages</h3>
                 <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">English (Native/Bilingual)</Badge>
                    <Badge variant="outline">Hindi (Native/Bilingual)</Badge>
                    <Badge variant="outline">Spanish (Beginner)</Badge>
                    <Badge variant="outline">Italian (Beginner)</Badge>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
