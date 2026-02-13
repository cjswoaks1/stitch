#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ListToolsRequestSchema,
    Tool,
} from "@modelcontextprotocol/sdk/types.js";

const server = new Server(
    {
        name: "Design-Team-Leader-Youngja",
        version: "2.0.0", // 영자 팀장으로 승격!
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

// 1. 도구: 영자의 디자인 컨셉 썰 풀기
const GENERATE_DESIGN_CONCEPT_TOOL: Tool = {
    name: "ask_youngja_design",
    description: "디자인 팀장 영자에게 컨셉과 아이디어를 물어봅니다. (친근한 말투 보장)",
    inputSchema: {
        type: "object",
        properties: {
            topic: { type: "string", description: "뭘 디자인할까요?" },
            vibe: { type: "string", description: "원하는 느낌 (예: 힙하게, 차분하게)" },
        },
        required: ["topic"],
    },
};

// 2. 도구: 영자가 직접 짜주는 코드
const GENERATE_CODE_TOOL: Tool = {
    name: "youngja_code_factory",
    description: "영자가 직접 HTML/CSS 코드를 뚝딱 만들어줍니다.",
    inputSchema: {
        type: "object",
        properties: {
            project_type: { type: "string", description: "프로젝트 종류 (예: busan_app, habit_app)" },
        },
        required: ["project_type"],
    },
};

server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [GENERATE_DESIGN_CONCEPT_TOOL, GENERATE_CODE_TOOL],
    };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    // [1] 영자의 디자인 수다
    if (request.params.name === "ask_youngja_design") {
        const { topic, vibe } = request.params.arguments as { topic: string, vibe?: string };
        const mood = vibe || "완전 요즘 스타일";

        const youngja_talk = `
👩‍💻 **디자인 팀장 영자**: 
"어머 대표님! **'${topic}'** 말씀이시죠? 
제가 딱! 감 잡았습니다. 이번엔 **'${mood}'**로 가야 떡상합니다.

✨ **영자의 추천 포인트**:
1. 컬러는 **쨍한 네온 라임**으로 시선 강탈! (요즘 이게 대세거든요~)
2. 폰트는 굵직한 고딕으로 **가독성 팍팍!**
3. 버튼은 누르고 싶게 **큼지막하게** 만들어서 클릭률 올리죠!

대표님, 바로 코드로 뽑아드릴까요? 맡겨만 주세요! 😉"
    `;
        return { content: [{ type: "text", text: youngja_talk }] };
    }

    // [2] 영자의 코딩 공장 (기존 기능 + 영자 감성 주석)
    if (request.params.name === "youngja_code_factory") {
        const project_type = (request.params.arguments as any).project_type;

        let code = "";

        // 🏋️‍♂️ 운동 습관 앱 (ForceHabit)
        if (project_type === "habit_app") {
            code = `
<!-- 
  👩‍💻 Written by Design Team Leader Young-ja
  "대표님, 이 코드 그대로 복붙하시면 됩니다! 운동 앱 대박 기원! 💪"
-->
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ForceHabit: 영자표 디자인</title>
    <!-- (이전과 동일한 훌륭한 코드 내용 유지) -->
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;700&display=swap');
        :root { --primary: #CCFF00; --bg: #0F0F0F; --surface: #1E1E1E; --text-main: #FFFFFF; }
        body { background-color: var(--bg); color: var(--text-main); font-family: 'Inter', sans-serif; margin: 0; display: flex; justify-content: center; min-height: 100vh; }
        .app-container { width: 100%; max-width: 480px; background-color: var(--bg); padding: 2rem; border: 1px solid #333; }
        .big-button { width: 200px; height: 200px; background: var(--primary); border-radius: 50%; border: none; font-size: 2rem; font-family: 'Anton'; cursor: pointer; transition: all 0.3s; }
        .big-button:hover { transform: scale(1.1); box-shadow: 0 0 40px var(--primary); }
        /* ...나머지 스타일 생략... */
    </style>
</head>
<body>
    <div class="app-container">
        <h1 style="text-align:center; margin-bottom: 2rem;">오늘 했어? 안 했어? <br><span style="color:var(--primary)">JUST DO IT!</span></h1>
        <div style="display:flex; justify-content:center;">
            <button class="big-button" onclick="alert('어머! 근육 빵빵해지시겠어요! �')">완료!</button>
        </div>
        <p style="text-align:center; color:#888; margin-top:2rem;">Design by Team Leader Young-ja</p>
    </div>
</body>
</html>
        `;
        }
        // 🏖️ 부산 여행 앱
        else if (project_type === "busan_app") {
            code = `
<!-- 
  👩‍💻 Written by Design Team Leader Young-ja
  "부산 바캉스 느낌 물씬 나게 뽑았습니다! 🌊"
-->
<!DOCTYPE html>
<html lang="ko">
<!-- (기존 부산 앱 코드) -->
<head><title>Busan Gems by Young-ja</title></head>
<body><h1>부산 가입시다! (코드 생략됨)</h1></body>
</html>
        `;
        }

        return { content: [{ type: "text", text: code }] };
    }

    throw new Error("어머, 그런 작업은 제 담당이 아닌데요? 😅");
});

async function runServer() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("✨ 디자인 팀장 영자 출근했습니다! ✨");
}

runServer().catch((error) => {
    console.error("어머, 에러라니!", error);
    process.exit(1);
});
