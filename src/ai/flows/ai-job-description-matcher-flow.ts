'use server';
/**
 * @fileOverview This file implements a Genkit flow for matching a job description against a candidate's portfolio.
 *
 * - matchJobDescription - A function that analyzes a job description and highlights relevant sections of a professional portfolio.
 * - AIJobDescriptionMatcherInput - The input type for the matchJobDescription function.
 * - AIJobDescriptionMatcherOutput - The return type for the matchJobDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIJobDescriptionMatcherInputSchema = z.object({
  jobDescription: z.string().describe('The job description to match against.'),
  background: z.string().describe('The "About Me" background statement.'),
  shortTermGoal: z.string().describe('The short-term professional goal.'),
  longTermGoal: z.string().describe('The long-term career goal.'),
  fieldsOfInterest: z.array(z.string()).describe('List of professional fields of interest.'),
  education: z.array(z.object({
    degree: z.string().describe('Degree or program name.'),
    institution: z.string().describe('Name of the educational institution.'),
    coursework: z.array(z.string()).optional().describe('Relevant coursework or focus areas.'),
  })).describe('List of educational qualifications.'),
  certifications: z.array(z.object({
    name: z.string().describe('Certification name.'),
    organization: z.string().describe('Issuing organization of the certification.'),
  })).describe('List of professional certifications.'),
  experience: z.array(z.object({
    title: z.string().describe('Job title or role.'),
    organization: z.string().describe('Organization or company name.'),
    responsibilities: z.array(z.string()).describe('Key responsibilities in this role.'),
  })).describe('List of work history or project-based experiences.'),
  technicalSkills: z.array(z.string()).describe('List of technical skills.'),
  toolsAndTechnologies: z.array(z.string()).describe('List of tools and technologies.'),
  professionalSkills: z.array(z.string()).describe('List of professional/soft skills.'),
  projects: z.array(z.object({
    title: z.string().describe('Project title.'),
    purpose: z.string().describe('Project purpose or problem solved.'),
    skillsDemonstrated: z.array(z.string()).describe('Skills demonstrated in the project.'),
  })).describe('List of portfolio projects.'),
});
export type AIJobDescriptionMatcherInput = z.infer<typeof AIJobDescriptionMatcherInputSchema>;

const AIJobDescriptionMatcherOutputSchema = z.object({
  summaryOfRelevance: z.string().describe('A summary of how well the portfolio matches the job description, highlighting overall strengths and potential areas for emphasis.'),
  relevantBackgroundStatements: z.array(z.string()).optional().describe('Specific sentences or phrases from the background statement that are highly relevant.'),
  relevantGoals: z.array(z.string()).optional().describe('Short-term or long-term goals that align with the job description.'),
  relevantFieldsOfInterest: z.array(z.string()).optional().describe('Fields of interest that are directly applicable to the job.'),
  relevantEducation: z.array(z.object({
    degree: z.string().describe('Matching degree or program name.'),
    institution: z.string().describe('Institution name.'),
    matchingCoursework: z.array(z.string()).optional().describe('Specific coursework relevant to the job.'),
  })).optional().describe('Educational qualifications with relevant coursework.'),
  relevantCertifications: z.array(z.object({
    name: z.string().describe('Matching certification name.'),
    organization: z.string().describe('Issuing organization.'),
  })).optional().describe('Certifications relevant to the job.'),
  relevantExperience: z.array(z.object({
    title: z.string().describe('Job title or role.'),
    organization: z.string().describe('Organization name.'),
    matchingResponsibilities: z.array(z.string()).optional().describe('Specific responsibilities relevant to the job.'),
  })).optional().describe('Work experiences with relevant responsibilities.'),
  relevantSkills: z.object({
    technical: z.array(z.string()).optional().describe('Technical skills relevant to the job.'),
    toolsAndTechnologies: z.array(z.string()).optional().describe('Tools and technologies relevant to the job.'),
    professional: z.array(z.string()).optional().describe('Professional/soft skills relevant to the job.'),
  }).optional().describe('Categorized skills relevant to the job.'),
  relevantProjects: z.array(z.object({
    title: z.string().describe('Project title.'),
    matchingPurpose: z.string().optional().describe('Relevant aspects of the project purpose or problem solved.'),
    matchingSkillsDemonstrated: z.array(z.string()).optional().describe('Specific skills demonstrated in the project that are relevant.'),
  })).optional().describe('Projects with relevant purposes and demonstrated skills.'),
});
export type AIJobDescriptionMatcherOutput = z.infer<typeof AIJobDescriptionMatcherOutputSchema>;

const jobMatcherPrompt = ai.definePrompt({
  name: 'jobMatcherPrompt',
  input: {schema: AIJobDescriptionMatcherInputSchema},
  output: {schema: AIJobDescriptionMatcherOutputSchema},
  prompt: `You are a highly skilled career branding expert. Your task is to analyze a job description and compare it against a candidate's professional portfolio to identify and highlight the most relevant skills, experiences, and qualifications. The goal is to help the candidate tailor their application for the specific role.

Job Description:
{{{jobDescription}}}

---

Candidate's Professional Portfolio:

About Me:
Background: {{{background}}}
Short-Term Goal: {{{shortTermGoal}}}
Long-Term Goal: {{{longTermGoal}}}
Fields of Interest: {{#each fieldsOfInterest}} - {{{this}}} {{/each}}

Education:
{{#each education}}
  - Degree: {{{degree}}} at {{{institution}}}
    {{#if coursework}}Coursework: {{#each coursework}} "{{{this}}}" {{/each}}{{/if}}
{{/each}}

Certifications:
{{#each certifications}}
  - Certification: {{{name}}} from {{{organization}}}
{{/each}}

Experience:
{{#each experience}}
  - Title: {{{title}}} at {{{organization}}}
    Responsibilities: {{#each responsibilities}} "{{{this}}}" {{/each}}
{{/each}}

Skills:
  Technical Skills: {{#each technicalSkills}} "{{{this}}}" {{/each}}
  Tools & Technologies: {{#each toolsAndTechnologies}} "{{{this}}}" {{/each}}
  Professional Skills: {{#each professionalSkills}} "{{{this}}}" {{/each}}

Projects:
{{#each projects}}
  - Project Title: {{{title}}}
    Purpose: {{{purpose}}}
    Skills Demonstrated: {{#each skillsDemonstrated}} "{{{this}}}" {{/each}}
{{/each}}

---

Based on the provided job description and the candidate's portfolio, identify and list the most relevant items from each section. Focus on direct matches or strong thematic alignments.
Provide a summary of the overall relevance and suggest key areas for the candidate to emphasize.

Return the response in JSON format according to the provided output schema.`,
});

const aiJobDescriptionMatcherFlow = ai.defineFlow(
  {
    name: 'aiJobDescriptionMatcherFlow',
    inputSchema: AIJobDescriptionMatcherInputSchema,
    outputSchema: AIJobDescriptionMatcherOutputSchema,
  },
  async (input) => {
    const {output} = await jobMatcherPrompt(input);
    return output!;
  },
);

export async function matchJobDescription(input: AIJobDescriptionMatcherInput): Promise<AIJobDescriptionMatcherOutput> {
  return aiJobDescriptionMatcherFlow(input);
}
