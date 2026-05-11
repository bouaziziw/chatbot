import prisma from '../config/prisma';

const FALLBACK_RESPONSE =
  "I'm not sure I understand. Could you rephrase or ask about our pricing, features, or support?";

export async function detectResponse(userMessage: string): Promise<string> {
  const normalized = userMessage.toLowerCase();

  const rules = await prisma.keywordRule.findMany();

  for (const rule of rules) {
    const matched = rule.keywords.some((kw: string) => normalized.includes(kw.toLowerCase()));
    if (matched) {
      return rule.response;
    }
  }

  return FALLBACK_RESPONSE;
}
