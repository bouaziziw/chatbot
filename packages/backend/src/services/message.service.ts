import { v4 as uuidv4 } from 'uuid';
import prisma from '../config/prisma';
import { detectResponse } from './keyword.service';
import type { Message, SendMessageResponse } from '@mini-chat/shared';

function toApiMessage(raw: {
  id: string;
  content: string;
  role: string;
  sessionId: string;
  createdAt: Date;
}): Message {
  return {
    id: raw.id,
    content: raw.content,
    role: raw.role as Message['role'],
    sessionId: raw.sessionId,
    createdAt: raw.createdAt.toISOString(),
  };
}

export async function processMessage(
  content: string,
  sessionId: string,
): Promise<SendMessageResponse> {
  const botResponse = await detectResponse(content);

  const [userRecord, botRecord] = await prisma.$transaction([
    prisma.message.create({
      data: { id: uuidv4(), content, role: 'user', sessionId },
    }),
    prisma.message.create({
      data: { id: uuidv4(), content: botResponse, role: 'bot', sessionId },
    }),
  ]);

  return {
    userMessage: toApiMessage(userRecord),
    botMessage: toApiMessage(botRecord),
  };
}

export async function getSessionMessages(sessionId: string): Promise<Message[]> {
  const records = await prisma.message.findMany({
    where: { sessionId },
    orderBy: { createdAt: 'asc' },
  });

  return records.map(toApiMessage);
}
