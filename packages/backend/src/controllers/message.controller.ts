import { Request, Response, NextFunction } from 'express';
import { processMessage, getSessionMessages } from '../services/message.service';
import type { SendMessageRequest } from '@mini-chat/shared';

export async function sendMessage(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { content, sessionId } = req.body as SendMessageRequest;

    if (!content || typeof content !== 'string' || content.trim().length === 0) {
      res.status(400).json({ message: 'Message content is required.' });
      return;
    }

    if (!sessionId || typeof sessionId !== 'string') {
      res.status(400).json({ message: 'sessionId is required.' });
      return;
    }

    if (content.trim().length > 1000) {
      res.status(400).json({ message: 'Message is too long (max 1000 characters).' });
      return;
    }

    const result = await processMessage(content.trim(), sessionId);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function getMessages(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { sessionId } = req.params;

    if (!sessionId) {
      res.status(400).json({ message: 'sessionId is required.' });
      return;
    }

    const messages = await getSessionMessages(sessionId);
    res.json({ messages });
  } catch (err) {
    next(err);
  }
}
