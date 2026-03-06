import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight, Database, FileText, UserCheck, Download } from "lucide-react";

export function Hero() {
  return (
    <section id="about" className="pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="px-3 py-1 text-sm font-semibold uppercase tracking-wider">
                Health Information Technology Specialist
              </Badge>
              <h1 className="font-headline text-5xl md:text-6xl font-bold leading-tight">
                Empowering Healthcare through <span className="text-primary">Data Integrity</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Hello, I’m Ruth Jomy. I specialize in medical documentation accuracy, health information management, and cybersecurity, helping bridge the gap between clinical care and data protection.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full gap-2 font-semibold shadow-lg shadow-primary/20" asChild>
                <a href="#projects">
                  View Projects <ChevronRight size={18} />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full font-semibold gap-2" asChild>
                <a href="/resume.pdf" download="Ruth_Jomy_Resume.pdf">
                  <Download size={18} /> Download Resume
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-secondary">
                  <Database size={20} />
                </div>
                <span className="text-sm font-medium">HIM Systems</span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-secondary">
                  <FileText size={20} />
                </div>
                <span className="text-sm font-medium">Medical Documentation</span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-secondary">
                  <UserCheck size={20} />
                </div>
                <span className="text-sm font-medium">RHIT Pathway</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-tr from-primary/10 via-secondary/10 to-primary/5 p-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-slate-200 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25"></div>
              <div className="relative h-full w-full rounded-xl border-4 border-white shadow-2xl overflow-hidden">
                 <img 
                    src="https://picsum.photos/seed/ruthjomy/800/800" 
                    alt="Ruth Jomy" 
                    className="object-cover h-full w-full"
                    data-ai-hint="professional headshot"
                 />
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-background p-6 rounded-2xl shadow-xl border md:flex hidden flex-col gap-1 max-w-[240px]">
                <p className="font-headline font-bold text-lg text-primary">Mission Driven</p>
                <p className="text-sm text-muted-foreground">Committed to accurate health information for improved patient care outcomes.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
