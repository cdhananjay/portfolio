import OpenAI from 'openai';
import { buildSystemPrompt } from '@/lib/systemPrompt';

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY ?? 'ollama',
    baseURL: process.env.OPENAI_BASE_URL ?? 'http://localhost:11434/v1',
});

type IncomingMessage = {
    role: string;
    content: string;
};

export async function POST(req: Request) {
    const { messages } = (await req.json()) as { messages?: IncomingMessage[] };

    const chatMessages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
        { role: 'system', content: buildSystemPrompt() },
        ...(Array.isArray(messages) ? messages : [])
            .filter(
                (m): m is { role: 'user' | 'assistant'; content: string } =>
                    (m.role === 'user' || m.role === 'assistant') &&
                    typeof m.content === 'string'
            )
            .map((m) => ({ role: m.role, content: m.content })),
    ];

    const stream = await client.chat.completions.create({
        model: process.env.OPENAI_MODEL ?? 'qwen3:4b',
        messages: chatMessages,
        stream: true,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
        async start(controller) {
            try {
                for await (const chunk of stream) {
                    const content = chunk.choices[0]?.delta?.content ?? '';
                    if (content) controller.enqueue(encoder.encode(content));
                }
            } finally {
                controller.close();
            }
        },
    });

    return new Response(readable, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
}
