# Agent K

Minimal hello-world agent in JavaScript using the OpenAI Agents SDK.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Set your API key:

```bash
export OPENAI_API_KEY=sk-...
```

3. Run the agent:

```bash
npm start
```

4. Or pass your own prompt:

```bash
npm start -- "Use your tool to greet Ada and tell me the time."
```

## What it does

- Creates an agent with simple instructions.
- Registers a local tool the agent can call.
- Sends your prompt into the agent with `run(...)`.
- Prints the final response to the terminal.

## Notes

This follows the OpenAI Agents SDK quickstart pattern:
- define an `Agent`
- add a `tool(...)` when the agent should call local code
- call `run(agent, input)`
- read `result.finalOutput`
