
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import fs from 'fs/promises';

async function main() {
    const transport = new StdioClientTransport({
        command: "node",
        args: ["./build/index.js"],
    });

    const client = new Client(
        { name: "stitch-habit-client", version: "1.0.0" },
        { capabilities: {} }
    );

    await client.connect(transport);

    console.log("💪 Stitch에게 운동 습관 앱 코드를 요청합니다...");

    const result = await client.callTool({
        name: "generate_code",
        arguments: {
            component: "habit_tracker",
            theme: "lime_neon"
        },
    });

    // @ts-ignore
    const htmlCode = result.content[0].text;

    const outputPath = "c:/Users/user/Desktop/force_habit.html";
    await fs.writeFile(outputPath, htmlCode, 'utf-8');

    console.log(`✅ 운동 앱 생성 완료: ${outputPath}`);

    await client.close();
}

main().catch(console.error);
