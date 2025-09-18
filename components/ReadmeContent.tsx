
import React from 'react';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mb-10">
    <h2 className="text-2xl font-semibold border-b-2 border-gray-600 pb-3 mb-4 text-cyan-400 tracking-wide">{title}</h2>
    <div className="space-y-4 text-gray-300 leading-relaxed">{children}</div>
  </section>
);

const SubSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mt-6">
        <h3 className="text-xl font-semibold text-gray-100 mb-3">{title}</h3>
        <div className="space-y-3 pl-4 border-l-2 border-gray-700">{children}</div>
    </div>
);

const ListItem: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <p><strong className="text-green-400 font-medium">{title}:</strong> {children}</p>
    </div>
);

const CodeBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="bg-gray-900 rounded-md p-3 my-2 text-sm">
        <code className="font-mono text-indigo-300 whitespace-pre-wrap">{children}</code>
    </div>
);


export const ReadmeContent: React.FC = () => {
  return (
    <article>
        <Section title="🔖 Project Title & Description">
            <p><strong className="text-white text-lg">GitHub Project Planner AI</strong> is an intelligent tool that automatically generates a comprehensive `README.md` and project plan for new software projects.</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
                <li><strong className="text-white">What it is:</strong> By providing a high-level project idea, users receive a structured, professional, and actionable project plan in Markdown format.</li>
                <li><strong className="text-white">Who it's for:</strong> This tool is designed for developers, project managers, and teams who want to quickly establish clear documentation and a strategic plan from the outset of a new project.</li>
                <li><strong className="text-white">Why it matters:</strong> It saves significant time in the initial project setup phase, ensures consistency in documentation across an organization, and embeds modern, AI-assisted development practices right from the beginning.</li>
            </ul>
        </Section>

        <Section title="🛠️ Tech Stack">
            <p>This project will be built using a modern, robust, and scalable technology stack.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div className="bg-gray-700/50 p-3 rounded-lg"><strong>Frontend:</strong> React 18+ with TypeScript</div>
                <div className="bg-gray-700/50 p-3 rounded-lg"><strong>Styling:</strong> Tailwind CSS</div>
                <div className="bg-gray-700/50 p-3 rounded-lg"><strong>AI Integration:</strong> Google Gemini API (@google/genai)</div>
                <div className="bg-gray-700/50 p-3 rounded-lg"><strong>State Management:</strong> React Hooks</div>
                <div className="bg-gray-700/50 p-3 rounded-lg"><strong>Build Tool:</strong> Vite</div>
                <div className="bg-gray-700/50 p-3 rounded-lg"><strong>Version Control:</strong> Git & GitHub</div>
            </div>
        </Section>

        <Section title="🧠 AI Integration Strategy">
            <p>AI will be a core partner throughout the development lifecycle, from initial scaffolding to final documentation. Our strategy is broken down into four key areas:</p>
            
            <SubSection title="1. Code Generation">
                <ListItem title="Initial Scaffolding">We will use a CLI-based AI assistant to generate boilerplate for React components.</ListItem>
                <p className="italic text-gray-400">Example Prompt:</p>
                <CodeBlock>"Create a React functional component using TypeScript and Tailwind CSS for a multi-line text input with a 'Generate' button below it. Include state management for the input."</CodeBlock>
                
                <ListItem title="Feature Implementation">An IDE extension will be used for real-time code completion and function generation.</ListItem>
                 <p className="italic text-gray-400">Example Prompt:</p>
                <CodeBlock>"Write a TypeScript function that takes a user's project description string and constructs a detailed prompt for a generative AI."</CodeBlock>

                <ListItem title="API Service Layer">We'll generate the service function for interacting with the Gemini API.</ListItem>
                 <p className="italic text-gray-400">Example Prompt:</p>
                <CodeBlock>"Create a TypeScript async function using the @google/genai library to call the 'gemini-2.5-flash' model. It should take a string prompt, handle API errors gracefully, and return the generated text."</CodeBlock>
            </SubSection>

            <SubSection title="2. Testing">
                <ListItem title="Unit Tests">An AI assistant will generate unit tests using Vitest and React Testing Library to ensure component reliability.</ListItem>
                <p className="italic text-gray-400">Example Prompt:</p>
                <CodeBlock>"Write unit tests for the 'ProjectInputForm' component. Test that the text area updates its state on change and that the 'Generate' button's onClick handler is called when clicked."</CodeBlock>

                <ListItem title="Integration Tests">AI will help outline end-to-end test cases for the main user flow.</ListItem>
                <p className="italic text-gray-400">Example Prompt:</p>
                <CodeBlock>"Outline integration test cases using Playwright for the main user flow: a user enters a project idea, clicks generate, a loading state appears, and finally, the generated README is displayed."</CodeBlock>
            </SubSection>

            <SubSection title="3. Documentation">
                <ListItem title="Docstrings & JSDoc">The IDE's AI assistant will be configured to automatically generate JSDoc comments for all new functions and components.</ListItem>
                <ListItem title="Inline Comments">AI will be used to clarify complex algorithms or business logic by highlighting code and asking for explanatory comments.</ListItem>
                <ListItem title="README Maintenance">This `README.md` itself will be reviewed and refined using AI.</ListItem>
                 <p className="italic text-gray-400">Example Prompt:</p>
                <CodeBlock>"Review this README.md for clarity, completeness, and professional tone. Suggest improvements to the 'AI Integration Strategy' section."</CodeBlock>
            </SubSection>

            <SubSection title="4. Context-Aware Techniques">
                <ListItem title="File & Directory Context">When generating new code, we will provide the AI with the contents of relevant files and the project's directory structure to ensure consistency.</ListItem>
                <ListItem title="API Schema Integration">We will feed the Gemini API's type definitions into the AI's context to ensure correct and type-safe usage.</ListItem>
                <ListItem title="Git Diff Analysis">For pull requests, we will use AI tools that can analyze a `git diff` to automatically generate a summary.</ListItem>
                 <p className="italic text-gray-400">Example Prompt:</p>
                <CodeBlock>"Generate a pull request summary based on the following git diff. Highlight the key changes, potential risks, and suggest areas for the reviewer to focus on."</CodeBlock>
            </SubSection>
        </Section>
    </article>
  );
};
