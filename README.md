
# 🔖 Project Plan: GitHub Project Planner AI

## Project Title & Description

**GitHub Project Planner AI** is an intelligent tool that automatically generates a comprehensive `README.md` and project plan for new software projects.

-   **What it is:** By providing a high-level project idea, users receive a structured, professional, and actionable project plan in Markdown format.
-   **Who it's for:** This tool is designed for developers, project managers, and teams who want to quickly establish clear documentation and a strategic plan from the outset of a new project.
-   **Why it matters:** It saves significant time in the initial project setup phase, ensures consistency in documentation across an organization, and embeds modern, AI-assisted development practices right from the beginning.

---

## 🛠️ Tech Stack

This project will be built using a modern, robust, and scalable technology stack.

-   **Frontend:** React 18+ with TypeScript
-   **Styling:** Tailwind CSS
-   **AI Integration:** Google Gemini API (`@google/genai`)
-   **State Management:** React Hooks (`useState`, `useEffect`, `useContext`)
-   **Build Tool:** Vite
-   **Version Control:** Git & GitHub

---

## 🧠 AI Integration Strategy

AI will be a core partner throughout the development lifecycle, from initial scaffolding to final documentation. Our strategy is broken down into four key areas:

### 1. Code Generation

-   **Initial Scaffolding:** We will use a CLI-based AI assistant to generate boilerplate for React components.
    -   *Example Prompt:* `"Create a React functional component using TypeScript and Tailwind CSS for a multi-line text input with a 'Generate' button below it. Include state management for the input."`
-   **Feature Implementation:** An IDE extension (e.g., GitHub Copilot) will be used for real-time code completion and function generation.
    -   *Example Prompt:* `"Write a TypeScript function that takes a user's project description string and constructs a detailed prompt for a generative AI. The prompt should ask the AI to generate a project title, description, tech stack, and AI integration strategy in Markdown format."`
-   **API Service Layer:** We'll generate the service function for interacting with the Gemini API.
    -   *Example Prompt:* `"Create a TypeScript async function using the @google/genai library to call the 'gemini-2.5-flash' model. It should take a string prompt, handle API errors gracefully, and return the generated text. Ensure the API key is read from process.env.API_KEY."`

### 2. Testing

-   **Unit Tests:** An AI assistant will generate unit tests using Vitest and React Testing Library to ensure component reliability.
    -   *Example Prompt:* `"Write unit tests for the 'ProjectInputForm' component. Test that the text area updates its state on change and that the 'Generate' button's onClick handler is called when clicked."`
-   **Integration Tests:** AI will help outline end-to-end test cases for the main user flow.
    -   *Example Prompt:* `"Outline integration test cases using Playwright for the main user flow: a user enters a project idea, clicks generate, a loading state appears, and finally, the generated README Markdown is displayed in a preview pane."`
-   **Edge Case Generation:** We will use AI to brainstorm and generate tests for potential edge cases.
    -   *Example Prompt:* `"What are the primary edge cases for a README generation app? Consider empty input, very long input, API failures, and malformed API responses. Generate test stubs for these cases."`

### 3. Documentation

-   **Docstrings & JSDoc:** The IDE's AI assistant will be configured to automatically generate JSDoc comments for all new functions and components, explaining their purpose, parameters, and return values.
-   **Inline Comments:** AI will be used to clarify complex algorithms or business logic by highlighting code and asking for explanatory comments.
    -   *Example Prompt:* `"Add inline comments to this function explaining the logic for streaming the response from the Gemini API and concatenating the chunks."`
-   **README Maintenance:** This `README.md` itself will be reviewed and refined using AI.
    -   *Example Prompt:* `"Review this README.md for clarity, completeness, and professional tone. Suggest improvements to the 'AI Integration Strategy' section."`

### 4. Context-Aware Techniques

-   **File & Directory Context:** When generating new code, we will provide the AI with the contents of relevant files (`@/components/Input.tsx`, `@/services/geminiService.ts`) and the project's directory structure. This ensures generated code is consistent with existing patterns, types (`@/types.ts`), and constants.
-   **API Schema Integration:** For the Gemini API, we will feed its documentation or type definitions (`@google/genai` types) into the AI's context to ensure correct and type-safe usage.
    -   *Example Prompt:* `"Given the following TypeScript types from the @google/genai library, refactor my API call to correctly handle the streaming response object."`
-   **Git Diff Analysis:** For pull requests, we will use AI tools that can analyze a `git diff` to automatically generate a summary.
    -   *Example Prompt:* `"Generate a pull request summary based on the following git diff. Highlight the key changes, potential risks, and suggest areas for the reviewer to focus on."`
