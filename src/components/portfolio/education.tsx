import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Award, Calendar } from "lucide-react";

const education = [
  {
    degree: "M.A / Health Information Technology: Specialization: IT & Cybersecurity",
    institution: "National Institution of Technology / DeVry University",
    date: "Expected September 2028",
    coursework: [
      "Medical Terminology",
      "Healthcare Documentation",
      "Health Information Management",
      "Healthcare Systems and Operations",
      "Professional Communication in Healthcare"
    ]
  }
];

const certifications = [
  {
    name: "RHIT (Registered Health Information Technician)",
    org: "American Health Information Management Association (AHIMA)",
    status: "In Progress",
    year: "Current"
  }
];

export function Education() {
  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-headline text-4xl font-bold mb-4">Academic Background</h2>
          <p className="text-muted-foreground">My formal training and professional certifications focus on the intersection of healthcare operations and information security.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary p-2 rounded-lg text-primary-foreground">
                <GraduationCap size={24} />
              </div>
              <h3 className="font-headline text-2xl font-bold">Education</h3>
            </div>
            
            {education.map((item, idx) => (
              <Card key={idx} className="border-none shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-1 bg-primary w-full" />
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl mb-1">{item.degree}</CardTitle>
                    <span className="text-xs font-bold bg-accent text-secondary px-2 py-1 rounded flex items-center gap-1">
                      <Calendar size={12} /> {item.date}
                    </span>
                  </div>
                  <p className="text-primary font-medium">{item.institution}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-bold mb-3 text-muted-foreground uppercase tracking-tight">Core Focus Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {item.coursework.map((course, cIdx) => (
                      <span key={cIdx} className="bg-background border text-xs font-medium px-3 py-1 rounded-full">
                        {course}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-secondary p-2 rounded-lg text-secondary-foreground">
                <Award size={24} />
              </div>
              <h3 className="font-headline text-2xl font-bold">Certifications</h3>
            </div>

            {certifications.map((cert, idx) => (
              <Card key={idx} className="border-none shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-1 bg-secondary w-full" />
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl mb-1">{cert.name}</CardTitle>
                    <span className="text-xs font-bold bg-accent text-secondary px-2 py-1 rounded">
                      {cert.year}
                    </span>
                  </div>
                  <p className="text-secondary font-medium">{cert.org}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted p-3 rounded-lg border border-dashed">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Status: <span className="font-bold text-foreground">{cert.status}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
