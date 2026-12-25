'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUp, Loader2, MessageCircle, RotateCcw, X } from 'lucide-react';
import { Bubble, BubbleContent } from '@/components/ui/bubble';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from '@/components/ui/input-group';
import { Message, MessageContent } from '@/components/ui/message';
import {
    MessageScroller,
    MessageScrollerButton,
    MessageScrollerContent,
    MessageScrollerItem,
    MessageScrollerProvider,
    MessageScrollerViewport,
} from '@/components/ui/message-scroller';

type ChatMsg = {
    role: 'user' | 'assistant';
    content: string;
};

const INITIAL_MESSAGES: ChatMsg[] = [
    {
        role: 'assistant',
        content:
            "Hi! I'm Dhananjay's portfolio assistant. Ask me about his projects, tech stack, education, or how to get in touch.",
    },
];

const QUICK_PROMPTS = [
    { label: 'Projects', query: 'What projects has he built?' },
    { label: 'Tech stack', query: 'What technologies does he use?' },
    { label: 'Education', query: 'What is he studying?' },
    { label: 'Contact', query: 'How can I contact him?' },
];

export function ChatBox() {
    const [open, setOpen] = useState(false);
    const [msgs, setMsgs] = useState<ChatMsg[]>(INITIAL_MESSAGES);
    const [prompt, setPrompt] = useState('');
    const [isStreaming, setIsStreaming] = useState(false);

    async function generateRes(history: ChatMsg[]) {
        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: history }),
            });
            if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);

            const reader = res.body.getReader();
            const decoder = new TextDecoder();

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;
                const content = decoder.decode(value, { stream: true });
                if (!content) continue;
                setMsgs((prev) =>
                    prev.map((m, i) =>
                        i === prev.length - 1
                            ? { ...m, content: m.content + content }
                            : m
                    )
                );
            }
        } catch (err) {
            console.error('Failed to generate response:', err);
            setMsgs((prev) =>
                prev.map((m, i) =>
                    i === prev.length - 1 && !m.content
                        ? { ...m, content: 'Error: failed to get a response.' }
                        : m
                )
            );
        } finally {
            setIsStreaming(false);
        }
    }

    async function sendMessage(rawText: string) {
        const text = rawText.trim();
        if (!text || isStreaming) return;
        const history: ChatMsg[] = [...msgs, { role: 'user', content: text }];
        setMsgs([...history, { role: 'assistant', content: '' }]);
        setPrompt('');
        setIsStreaming(true);
        await generateRes(history);
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        void sendMessage(prompt);
    }

    const canReset = msgs.length > INITIAL_MESSAGES.length && !isStreaming;
    const showQuickPrompts =
        msgs.length === INITIAL_MESSAGES.length && !isStreaming;

    return (
        <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
            {open && (
                <Card className="w-[min(22rem,calc(100vw-2.5rem))] gap-0 overflow-hidden py-0 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between border-b px-4 py-2.5">
                        <CardTitle className="text-sm font-medium">
                            Ask about me
                        </CardTitle>
                        <div className="flex items-center gap-1">
                            {canReset && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-xs"
                                    aria-label="Reset chat"
                                    onClick={() => setMsgs(INITIAL_MESSAGES)}
                                >
                                    <RotateCcw className="size-3.5" />
                                </Button>
                            )}
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                aria-label="Close assistant"
                                onClick={() => setOpen(false)}
                            >
                                <X className="size-3.5" />
                            </Button>
                        </div>
                    </CardHeader>

                    <CardContent className="min-h-0 p-0">
                        <div className="flex h-64 min-h-0 flex-col overflow-hidden">
                            <MessageScrollerProvider>
                                <MessageScroller>
                                    <MessageScrollerViewport>
                                        <MessageScrollerContent className="gap-3 px-4 py-3">
                                            {msgs.map((message, idx) => {
                                                const isWaiting =
                                                    isStreaming &&
                                                    idx === msgs.length - 1 &&
                                                    message.role ===
                                                        'assistant' &&
                                                    !message.content;

                                                return (
                                                    <MessageScrollerItem
                                                        key={message.role + idx}
                                                        messageId={
                                                            message.role +
                                                            idx.toString()
                                                        }
                                                        scrollAnchor={
                                                            message.role ===
                                                            'user'
                                                        }
                                                    >
                                                        <Message
                                                            align={
                                                                message.role ===
                                                                'user'
                                                                    ? 'end'
                                                                    : 'start'
                                                            }
                                                        >
                                                            <MessageContent>
                                                                <Bubble
                                                                    variant={
                                                                        message.role ===
                                                                        'user'
                                                                            ? 'default'
                                                                            : 'muted'
                                                                    }
                                                                >
                                                                    <BubbleContent className="whitespace-pre-wrap">
                                                                        {isWaiting ? (
                                                                            <span className="text-muted-foreground animate-pulse">
                                                                                Thinking...
                                                                            </span>
                                                                        ) : (
                                                                            message.content
                                                                        )}
                                                                    </BubbleContent>
                                                                </Bubble>
                                                            </MessageContent>
                                                        </Message>
                                                    </MessageScrollerItem>
                                                );
                                            })}
                                        </MessageScrollerContent>
                                    </MessageScrollerViewport>
                                    <MessageScrollerButton />
                                </MessageScroller>
                            </MessageScrollerProvider>
                        </div>
                    </CardContent>

                    <CardFooter className="flex-col items-stretch gap-2 border-t px-4 py-3">
                        {showQuickPrompts && (
                            <div className="flex flex-wrap gap-1.5">
                                {QUICK_PROMPTS.map((item) => (
                                    <Button
                                        key={item.label}
                                        type="button"
                                        variant="outline"
                                        size="xs"
                                        className="rounded-full text-xs text-muted-foreground hover:text-foreground"
                                        onClick={() =>
                                            void sendMessage(item.query)
                                        }
                                    >
                                        {item.label}
                                    </Button>
                                ))}
                            </div>
                        )}
                        <form onSubmit={handleSubmit} className="w-full">
                            <InputGroup>
                                <InputGroupInput
                                    value={prompt}
                                    disabled={isStreaming}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder={
                                        isStreaming
                                            ? 'Thinking...'
                                            : 'Ask a question...'
                                    }
                                    aria-label="Ask a question about Dhananjay"
                                    type="text"
                                />
                                <InputGroupAddon align="inline-end">
                                    <InputGroupButton
                                        type="submit"
                                        size="icon-xs"
                                        variant="default"
                                        disabled={isStreaming || !prompt.trim()}
                                        aria-label="Send message"
                                    >
                                        {isStreaming ? (
                                            <Loader2 className="animate-spin" />
                                        ) : (
                                            <ArrowUp />
                                        )}
                                    </InputGroupButton>
                                </InputGroupAddon>
                            </InputGroup>
                        </form>
                    </CardFooter>
                </Card>
            )}

            <Button
                type="button"
                size="icon-lg"
                className="size-12 rounded-full shadow-lg"
                aria-label={open ? 'Close assistant' : 'Open assistant'}
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
            >
                {open ? (
                    <X className="size-5" />
                ) : (
                    <MessageCircle className="size-5" />
                )}
            </Button>
        </div>
    );
}
