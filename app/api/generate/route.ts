import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic();

export async function POST(request: NextRequest) {
  const { productName, targetAudience, features, cta, industry } = await request.json();

  const prompt = `You are an expert copywriter and landing page designer. Create compelling landing page content for the following product:

Product Name: ${productName}
Industry: ${industry}
Target Audience: ${targetAudience}
Key Features: ${features}
Call to Action: ${cta}

Return a JSON object with this exact structure (no markdown, just raw JSON):
{
  "headline": "main hero headline (max 10 words, punchy)",
  "subheadline": "supporting text (max 20 words)",
  "heroDescription": "2-3 sentence product description",
  "features": [
    {"icon": "emoji", "title": "feature title", "description": "one sentence description"},
    {"icon": "emoji", "title": "feature title", "description": "one sentence description"},
    {"icon": "emoji", "title": "feature title", "description": "one sentence description"}
  ],
  "testimonial": {
    "quote": "realistic customer testimonial",
    "author": "First Name L.",
    "role": "Job Title at Company"
  },
  "faq": [
    {"question": "common question", "answer": "clear answer"},
    {"question": "common question", "answer": "clear answer"}
  ],
  "ctaSection": {
    "headline": "urgency-driven CTA headline",
    "buttonText": "${cta}"
  },
  "stats": [
    {"value": "metric like 10x or 98%", "label": "short label"},
    {"value": "metric", "label": "short label"},
    {"value": "metric", "label": "short label"}
  ]
}`;

  const message = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 1500,
    messages: [{ role: 'user', content: prompt }],
  });

  const content = message.content[0];
  if (content.type !== 'text') throw new Error('Unexpected response type');
  
  const jsonText = content.text.replace(/```json\n?|\n?```/g, '').trim();
  const data = JSON.parse(jsonText);
  
  return NextResponse.json(data);
}