"use client";

import { useState } from "react";
import { matchJobDescription, AIJobDescriptionMatcherOutput } from "@/ai/flows/ai-job-description-matcher-flow";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, CheckCircle2, Target, Lightbulb } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export function AIMatcher() {
  const [jobDesc, setJobDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIJobDescriptionMatcherOutput | null>(null);

  const portfolioData = {
    background: "Hello, I’m Ruth Jomy, a student at DeVry University pursuing my Health Information Technology: Specialization: IT and Cybersecurity and focus on healthcare professional with a strong interest in Health Information Management and medical documentation accuracy.",
    shortTermGoal: "To obtain the RHIT credential and begin contributing to healthcare organizations by supporting accurate health information management and medical record documentation.",
    longTermGoal: "To grow within the Health Information Management field, contributing to healthcare data quality, compliance, and healthcare system improvement.",
    fieldsOfInterest: ["RHIT", "Government job", "HIT"],
    education: [
      {
        degree: "M.A / Health Information Technology: Specialization: IT & Cybersecurity",
        institution: "DeVry University",
        coursework: ["Medical Terminology", "Healthcare Documentation", "Health Information Management", "Healthcare Systems and Operations"]
      }
    ],
    certifications: [
      {
        name: "RHIT Issuing Organization: American Health Information Management Association (AHIMA)",
        organization: "AHIMA"
      }
    ],
    experience: [
      {
        title: "Secretary to Media Specialist",
        organization: "Churchill Junior High School",
        responsibilities: [
          "Media Center Operations: Manages library materials",
          "Clerical Support: Daily office tasks",
          "Technical Support: Computer and copier assistance"
        ]
      }
    ],
    technicalSkills: ["EHR Systems", "Microsoft Suite", "Digital Documentation Systems"],
    toolsAndTechnologies: ["Medical Terminology", "Healthcare Documentation", "HIM Fundamentals"],
    professionalSkills: ["Attention to Detail", "Time Management", "Problem Solving"],
    projects: [
      {
        title: "Party Planner / RJ Party Planner JC",
        purpose: "AI in BootCamp/ Hugging Face/ Firebase Studio",
        skillsDemonstrated: ["Medical terminology analysis", "Analytical thinking"]
      }
    ]
  };

  const handleMatch = async () => {
    if (!jobDesc.trim()) return;
    setLoading(true);
    try {
      const output = await matchJobDescription({
        jobDescription: jobDesc,
        ...portfolioData
      });
      setResult(output);
    } catch (error) {
      console.error("Error matching job:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-matcher" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-background rounded-3xl shadow-2xl overflow-hidden border p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2 space-y-6">
              <div className="space-y-4">
                <Badge className="bg-primary/10 text-primary border-none">GenAI Power</Badge>
                <h2 className="font-headline text-4xl font-bold">Job Matcher Tool</h2>
                <p className="text-muted-foreground">
                  Paste a job description below, and our AI will analyze how my skills and experience align with the role.
                </p>
              </div>

              <div className="space-y-4">
                <Textarea
                  placeholder="Paste the job description here..."
                  className="min-h-[250px] resize-none rounded-2xl bg-muted/30 focus:bg-background border-none shadow-inner"
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                />
                <Button 
                  onClick={handleMatch} 
                  disabled={loading || !jobDesc} 
                  className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/25 gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                  {loading ? "Analyzing..." : "Match My Portfolio"}
                </Button>
              </div>
            </div>

            <div className="md:w-1/2">
              {!result ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-muted/20 rounded-2xl border-2 border-dashed border-muted">
                  <Target size={48} className="text-muted-foreground mb-4 opacity-50" />
                  <p className="text-muted-foreground font-medium">Results will appear here once analyzed.</p>
                </div>
              ) : (
                <div className="space-y-6 animate-in fade-in duration-500">
                  <Card className="border-none shadow-md bg-primary text-primary-foreground">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target /> Relevance Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="leading-relaxed">{result.summaryOfRelevance}</p>
                    </CardContent>
                  </Card>

                  <Accordion type="single" collapsible className="w-full">
                    {result.relevantSkills && (
                      <AccordionItem value="skills" className="border-b-0 mb-4 bg-muted/30 rounded-xl px-4 overflow-hidden">
                        <AccordionTrigger className="hover:no-underline font-bold text-lg">
                          <span className="flex items-center gap-2"><Lightbulb size={20} className="text-primary"/> Matching Skills</span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-6">
                           <div className="space-y-4">
                              {result.relevantSkills.technical && (
                                <div>
                                  <p className="text-xs font-bold uppercase text-muted-foreground mb-2">Technical</p>
                                  <div className="flex flex-wrap gap-2">
                                    {result.relevantSkills.technical.map(s => <Badge key={s} variant="outline" className="bg-background">{s}</Badge>)}
                                  </div>
                                </div>
                              )}
                              {result.relevantSkills.professional && (
                                <div>
                                  <p className="text-xs font-bold uppercase text-muted-foreground mb-2">Professional</p>
                                  <div className="flex flex-wrap gap-2">
                                    {result.relevantSkills.professional.map(s => <Badge key={s} variant="outline" className="bg-background">{s}</Badge>)}
                                  </div>
                                </div>
                              )}
                           </div>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {result.relevantExperience && (
                      <AccordionItem value="exp" className="border-b-0 mb-4 bg-muted/30 rounded-xl px-4 overflow-hidden">
                        <AccordionTrigger className="hover:no-underline font-bold text-lg">
                           <span className="flex items-center gap-2"><CheckCircle2 size={20} className="text-secondary"/> Matching Experience</span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-6">
                          <div className="space-y-4">
                            {result.relevantExperience.map((exp, i) => (
                              <div key={i} className="bg-background p-4 rounded-lg border">
                                <p className="font-bold text-primary">{exp.title}</p>
                                <p className="text-sm text-muted-foreground mb-2">{exp.organization}</p>
                                <ul className="list-disc pl-4 space-y-1">
                                  {exp.matchingResponsibilities?.map((r, ri) => (
                                    <li key={ri} className="text-sm">{r}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    )}
                  </Accordion>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
