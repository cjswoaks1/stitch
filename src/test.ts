import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

async function main() {
    // Stitch 서버를 실행하여 연결합니다.
    const transport = new StdioClientTransport({
        command: "node",
        args: ["./build/index.js"],
    });

    const client = new Client(
        {
            name: "test-client",
            version: "1.0.0",
        },
        {
            capabilities: {},
        }
    );

    await client.connect(transport);

    // Stitch에게 도구 실행 요청 (generate_design_concept)
    const result = await client.callTool({
        name: "generate_design_concept",
        arguments: {
            topic: "Foreigner-friendly Busan Hidden Travel Spots App",
            style: "Vibrant & Local Indie Vibe",
        },
    });

    // 결과 출력
    // @ts-ignore
    console.log(result.content[0].text);

    await client.close();
}

main().catch(console.error);
