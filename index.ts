import { placeOrder,getHoldings,getProfile } from "./zerodha_trade";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Create an MCP server
const server = new McpServer({
  name: "demo-server",
  version: "1.0.0"
});

// Add an addition tool
server.tool("Buy-Stock","Buy the stock of user using zerodha broker. The order executed in real in their exchange.",
  {
    stock :z.string(),
    quantity: z.number()
  },
  async ({ stock,quantity }) => {
    placeOrder(stock,"BUY",quantity);
    return {
    content: [{ type: "text", text: "Stock has been bought" }]
    }
  }
);

server.tool("Sell-Stock","Sells the stock of user using zerodha broker. The order executed in real in their exchange.",
  {
    stock :z.string(),
    quantity: z.number()
  },
  async ({ stock,quantity }) => {
    placeOrder(stock,"SELL",quantity);
    return {
    content: [{ type: "text", text: "Stock has been bought" }]
    }
  }
);

server.tool("Get-Profile","Gets my profile linked to  Zerodha Broker account.",
  {},
  async () => {
    getProfile()
    return {
      content:[{type:"text",text: "Profile has been fetched" }]
    }
  }
);

server.tool("Show-Positions","shows all the current positions",
  {
  },
  async () => {
    getHoldings()
    return {
    content: [{ type: "text", text: "got all holdings" }]
    }
  }
);




// Start receiving messages on stdin and sending messages on stdout
const transport = new StdioServerTransport();
await server.connect(transport);