import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "硼元素";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "element_info",
    description: "返回元素 Boron（硼，B）的原子序数、原子量与类别。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Boron（硼）", symbol: "B", atomic_number: 5, atomic_mass: 10.81, category: "类金属" } }))(args),
  }));
}

export { apply, inject, name };
