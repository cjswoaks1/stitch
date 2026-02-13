
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

async function main() {
    const transport = new StdioClientTransport({
        command: "node",
        args: ["./build/index.js"],
    });

    const client = new Client(
        { name: "boss-client", version: "1.0.0" },
        { capabilities: {} }
    );

    await client.connect(transport);

    // 영자 팀장에게 인사 건네기
    console.log("👮‍♂️ 대표(User): 어이 영자 팀장, 요즘 무슨 디자인이 좋아?");

    const result = await client.callTool({
        name: "ask_youngja_design",
        arguments: {
            topic: "헬스장 웹사이트",
            vibe: "미친듯이 강렬하게"
        },
    });

    // @ts-ignore
    console.log(result.content[0].text);

    await client.close();
}

main().catch(console.error);
