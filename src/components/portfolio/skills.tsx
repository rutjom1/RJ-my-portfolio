import { Badge } from "@/components/ui/badge";
import { Laptop, Wrench, Users } from "lucide-react";

const skillCategories = [
  {
    title: "Technical Expertise",
    icon: <Laptop size={24} />,
    skills: ["EHR Systems", "Microsoft Word", "Microsoft PowerPoint", "Microsoft Excel", "Online Learning Platforms", "Digital Documentation Systems"]
  },
  {
    title: "Core HIM Competencies",
    icon: <Wrench size={24} />,
    skills: ["Medical Terminology", "Healthcare Documentation", "HIM Fundamentals", "Healthcare Data Organization", "Medical Record Review", "Healthcare Compliance Awareness"]
  },
  {
    title: "Professional & Soft Skills",
    icon: <Users size={24} />,
    skills: ["Attention to Detail", "Time Management", "Professional Communication", "Analytical Thinking", "Organization", "Problem Solving", "Continuous Learning"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-headline text-4xl font-bold mb-4">Core Competencies</h2>
          <p className="text-muted-foreground">A multi-disciplinary skill set combining technical healthcare knowledge with professional administrative excellence.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="bg-background p-8 rounded-2xl shadow-sm border border-transparent hover:border-primary/20 transition-all hover:shadow-md">
              <div className="text-primary mb-6 bg-primary/10 w-fit p-3 rounded-xl">
                {cat.icon}
              </div>
              <h3 className="font-headline text-xl font-bold mb-6">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <Badge key={sIdx} variant="secondary" className="bg-muted/50 text-foreground border-none hover:bg-primary hover:text-primary-foreground transition-colors cursor-default py-1.5 px-3">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
