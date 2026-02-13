
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import fs from 'fs/promises';
import path from 'path';

async function main() {
    // 1. Stitch 서버 연결
    const transport = new StdioClientTransport({
        command: "node",
        args: ["./build/index.js"],
    });

    const client = new Client(
        { name: "stitch-demo-client", version: "1.0.0" },
        { capabilities: {} }
    );

    await client.connect(transport);

    console.log("🤖 Stitch에게 디자인 코드를 요청합니다...");

    // 2. Stitch에게 코드 생성 요청
    const result = await client.callTool({
        name: "generate_code",
        arguments: {
            component: "landing_page",
            theme: "dark_neon"
        },
    });

    // @ts-ignore
    const htmlCode = result.content[0].text;

    // 3. 파일로 저장
    const outputPath = "c:/Users/user/Desktop/busan_app_demo.html";
    await fs.writeFile(outputPath, htmlCode, 'utf-8');

    console.log(`✨ 파일 생성 완료: ${outputPath}`);

    await client.close();
}

main().catch(console.error);
