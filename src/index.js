#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("@modelcontextprotocol/sdk/server/index.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const types_js_1 = require("@modelcontextprotocol/sdk/types.js");
const zod_1 = require("zod");
// 1. 서버 인스턴스 생성: Stitch라는 이름의 에이전트(서버)를 만듭니다.
const server = new index_js_1.Server({
    name: "stitch-design-agent",
    version: "1.0.0",
}, {
    capabilities: {
        tools: {}, // 이 서버는 '도구(Tool)' 기능을 제공하겠다고 선언
    },
});
// 2. 도구 정의: Stitch가 사용할 수 있는 스킬을 정의합니다.
// 예시로 'generate_design_concept'이라는 도구를 하나 만들어두겠습니다.
const GENERATE_DESIGN_CONCEPT_TOOL = {
    name: "generate_design_concept",
    description: "사용자의 요구사항을 바탕으로 디자인 컨셉을 제안합니다.",
    inputSchema: {
        type: "object",
        properties: {
            topic: {
                type: "string",
                description: "디자인 주제 (예: 모바일 앱, 웹사이트, 로고 등)",
            },
            style: {
                type: "string",
                description: "원하는 스타일 (예: 미니멀, 레트로, 사이버펑크 등)",
            },
        },
        required: ["topic"],
    },
};
// 3. 도구 목록 제공 핸들러: 클라이언트(저 Antigravity)가 "너 무슨 도구 있어?"라고 물어보면 대답해줍니다.
server.setRequestHandler(types_js_1.ListToolsRequestSchema, async () => {
    return {
        tools: [GENERATE_DESIGN_CONCEPT_TOOL],
    };
});
// 4. 도구 실행 핸들러: 클라이언트가 "이 도구 써줘!"라고 요청하면 실제로 실행합니다.
server.setRequestHandler(types_js_1.CallToolRequestSchema, async (request) => {
    if (request.params.name === "generate_design_concept") {
        const { topic, style } = request.params.arguments;
        const designStyle = style ? `[${style}] 스타일의 ` : "";
        const concept = `
🎨 **Stitch 디자인 컨셉 제안**
- 주제: ${topic}
- 스타일: ${style || "자유 형식"}
- 제안: ${designStyle}${topic}에 대한 혁신적인 디자인을 구상했습니다. 사용자 경험(UX)을 최우선으로 고려하며, 시각적 임팩트를 주는 레이아웃을 추천합니다.
    `;
        return {
            content: [
                {
                    type: "text",
                    text: concept,
                },
            ],
        };
    }
    throw new Error("도구를 찾을 수 없습니다.");
});
// 5. 서버 시작: 표준 입출력(stdio)을 통해 통신을 시작합니다.
async function runServer() {
    const transport = new stdio_js_1.StdioServerTransport();
    await server.connect(transport);
    console.error("Stitch Design Agent Server running on stdio");
}
runServer().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map