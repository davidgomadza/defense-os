'use server';

import { aiThreatHunting } from '@/ai/flows/ai-threat-hunting';

export async function analyzeThreatsAction(logData: string) {
  try {
    if (!logData.trim()) {
        return { success: true, data: { anomalies: [], recommendations: 'Log data is empty. No threats to analyze.' } };
    }
    const result = await aiThreatHunting({ logData });
    return { success: true, data: result };
  } catch (error) {
    console.error('AI Threat Hunting Error:', error);
    return { success: false, error: 'Failed to connect to AI analysis core.' };
  }
}
