import { Briefcase, CheckCircle2 } from "lucide-react";

const history = [
  {
    role: "Secretary to Media Specialist",
    org: "Churchill Junior High School",
    period: "2024 - 2025",
    responsibilities: [
      "Managed acquisition, processing, distribution, and retrieval of materials.",
      "Provided technical support for students and staff with hardware and systems.",
      "Handled daily administrative operations and accurate record-keeping.",
      "Assisted in organizational maintenance and library program delivery."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/3">
            <div className="sticky top-32">
              <h2 className="font-headline text-4xl font-bold mb-6">Professional Journey</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Building transferable skills in organization, technical support, and documentation within educational and administrative environments.
              </p>
              <div className="p-6 bg-accent rounded-2xl border border-secondary/20">
                <p className="italic text-secondary font-medium">
                  "Organized, reliable health data plays a critical role in improving healthcare outcomes."
                </p>
              </div>
            </div>
          </div>

          <div className="md:w-2/3 space-y-12">
            {history.map((job, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 border-l-2 border-muted pb-4">
                <div className="absolute -left-[11px] top-0 w-5 h-5 bg-background border-4 border-primary rounded-full" />
                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-bold text-primary mb-1 block uppercase tracking-widest">{job.period}</span>
                    <h3 className="font-headline text-2xl font-bold">{job.role}</h3>
                    <p className="text-lg font-medium text-muted-foreground flex items-center gap-2">
                      <Briefcase size={18} /> {job.org}
                    </p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    {job.responsibilities.map((resp, rIdx) => (
                      <div key={rIdx} className="flex gap-3 items-start">
                        <CheckCircle2 className="text-primary mt-1 shrink-0" size={16} />
                        <p className="text-sm text-foreground/80 leading-relaxed">{resp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
