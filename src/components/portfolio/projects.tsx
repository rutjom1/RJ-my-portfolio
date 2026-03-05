import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Database, Search, BrainCircuit } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Party Planner AI / RJ Party Planner JC",
    description: "An innovative application integrating AI for specialized event coordination, leveraging generative models to solve complex planning problems.",
    purpose: "Explored AI applications in event management using cutting-edge models and cloud infrastructure.",
    tools: ["Firebase Studio", "Hugging Face", "Ollama", "ChatGPT"],
    skills: ["Medical terminology analysis", "Academic research", "Healthcare language comprehension", "Analytical thinking"],
    icon: <BrainCircuit size={24} />
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-headline text-4xl font-bold mb-4">Selected Projects</h2>
          <p className="text-muted-foreground">Showcasing my technical versatility and problem-solving approach in both healthcare and technology domains.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {projects.map((proj, idx) => (
            <Card key={idx} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="aspect-video relative overflow-hidden bg-accent/20">
                 <img 
                    src="https://picsum.photos/seed/project-rj/1200/800" 
                    alt={proj.title} 
                    className="object-cover h-full w-full opacity-80 group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint="data visualization"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                 <div className="absolute top-4 left-4">
                    <div className="bg-primary text-primary-foreground p-3 rounded-xl shadow-lg">
                      {proj.icon}
                    </div>
                 </div>
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{proj.title}</CardTitle>
                <CardDescription className="text-base mt-2">{proj.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Tools & Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {proj.tools.map((tool, tIdx) => (
                      <Badge key={tIdx} variant="outline" className="font-medium">{tool}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-secondary mb-3">Skills Demonstrated</h4>
                  <div className="flex flex-wrap gap-2">
                    {proj.skills.map((skill, sIdx) => (
                      <Badge key={sIdx} variant="secondary" className="bg-secondary/10 text-secondary-foreground border-none font-medium">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button className="w-full gap-2 rounded-xl h-12">
                  View Case Study <ExternalLink size={16} />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
