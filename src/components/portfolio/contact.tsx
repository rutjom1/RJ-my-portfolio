import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ExternalLink, ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline text-5xl font-bold mb-6">Let's Connect</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              I’m always open to professional collaborations, healthcare networking, and career opportunities in Health Information Management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <a 
              href="mailto:rutjom1@gmail.com" 
              className="group bg-muted/5 p-8 rounded-3xl border border-muted/20 hover:border-primary transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform">
                  <Mail size={32} />
                </div>
                <div>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">Email Me</p>
                  <p className="text-xl font-bold">rutjom1@gmail.com</p>
                </div>
              </div>
              <ArrowUpRight className="text-muted-foreground group-hover:text-primary transition-colors" />
            </a>

            <a 
              href="#" 
              target="_blank"
              className="group bg-muted/5 p-8 rounded-3xl border border-muted/20 hover:border-secondary transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-secondary-foreground group-hover:scale-110 transition-transform">
                  <Linkedin size={32} />
                </div>
                <div>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">LinkedIn</p>
                  <p className="text-xl font-bold">Ruth Jomy</p>
                </div>
              </div>
              <ArrowUpRight className="text-muted-foreground group-hover:text-secondary transition-colors" />
            </a>
          </div>

          <div className="flex flex-col items-center justify-center pt-16 border-t border-muted/20 text-center">
            <p className="text-muted-foreground mb-4">© 2024 Ruth Jomy. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
