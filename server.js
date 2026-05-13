const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { ListToolsRequestSchema, CallToolRequestSchema } = require("@modelcontextprotocol/sdk/types.js");

const server = new Server(
  { name: "tutorial", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "add",
      description: "두 숫자를 더하는 함수",
      inputSchema: {
        type: "object",
        properties: {
          a: { type: "number" },
          b: { type: "number" }
        },
        required: ["a", "b"]
      }
    },
    {
      name: "reverse",
      description: "문자열을 뒤집는 함수",
      inputSchema: {
        type: "object",
        properties: {
          text: { type: "string" }
        },
        required: ["text"]
      }
    }
  ]
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  if (name === "add") {
    console.error(`툴사용: add(${args.a}, ${args.b})`);
    return { content: [{ type: "text", text: String(args.a + args.b) }] };
  }
  if (name === "reverse") {
    const reversed = args.text.split("").reverse().join("");
    console.error(`툴사용: reverse("${args.text}") → "${reversed}"`);
    return { content: [{ type: "text", text: reversed }] };
  }
  throw new Error("Unknown tool");
});

console.error("MCP server running");
const transport = new StdioServerTransport();
server.connect(transport);
