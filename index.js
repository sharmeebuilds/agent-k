import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

const prompt =
  process.argv.slice(2).join(" ") ||
  "Use your tool to greet Sharmeeb and mention the current time.";

const getGreetingTool = tool({
  name: "get_greeting",
  description: "Create a hello-world style greeting for a person at the current local time.",
  parameters: z.object({
    name: z.string().describe("The name of the person to greet."),
  }),
  async execute({ name }) {
    const now = new Date().toLocaleTimeString();
    return `Hello, ${name}. The local time is ${now}.`;
  },
});

const helloAgent = new Agent({
  name: "Hello Agent",
  instructions:
    "You are a beginner's first JavaScript agent. Keep responses short, clear, and friendly. Use the greeting tool when the user asks for a hello-world style greeting or asks for the time.",
  tools: [getGreetingTool],
});

async function main() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY environment variable.");
  }

  const result = await run(helloAgent, prompt);
  console.log(result.finalOutput);
}

main().catch((error) => {
  console.error("Agent run failed.");
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
