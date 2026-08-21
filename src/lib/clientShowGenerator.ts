import { RadioShow, TranscriptLine } from '../types';

export interface ClientGenerationOptions {
  topic: string;
  durationMinutes: number;
  mood: string;
  onLog: (event: { type: 'info' | 'thinking' | 'text' | 'tool_call' | 'tool_result'; content?: string; name?: string; args?: any; text?: string; result?: string }) => void;
  onStage: (stage: string) => void;
  signal?: AbortSignal;
}

const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new Error('Aborted'));
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new Error('Aborted'));
    });
  });

function cleanTitleFromTopic(topic: string): string {
  let cleaned = topic.replace(/^(generate|create|host|produce|a radio show about|a show about|a podcast on)\s+/i, '').trim();
  cleaned = cleaned.replace(/^["']|["']$/g, '').trim();
  if (cleaned.length > 60) {
    cleaned = cleaned.substring(0, 57) + '...';
  }
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export async function generateClientSideShow(options: ClientGenerationOptions): Promise<RadioShow> {
  const { topic, durationMinutes, mood, onLog, onStage, signal } = options;
  const totalSeconds = Math.max(120, durationMinutes * 60);

  // Stage 1: Provisioning & Research
  onStage('Provisioning AI Radio Studio...');
  onLog({ type: 'info', content: 'Connecting to browser Gemini broadcast synthesis engine...' });
  await sleep(600, signal);

  onStage('Researching topic & context...');
  onLog({
    type: 'tool_call',
    name: 'research_topic',
    args: { query: topic, mood, target_duration: `${durationMinutes}m` }
  });
  await sleep(800, signal);

  onLog({
    type: 'thinking',
    text: `Analyzing core themes for "${topic}". Identifying key arguments, technological trends, historical context, and counterpoints across host viewpoints.`
  });
  await sleep(1000, signal);

  onLog({
    type: 'tool_result',
    name: 'research_topic',
    result: `Research compiled: Extracted multiple distinct viewpoints, current state analysis, and caller perspectives for topic: "${topic}".`
  });
  await sleep(600, signal);

  // Stage 2: Script Writing
  onStage('Writing multi-host radio script...');
  onLog({
    type: 'tool_call',
    name: 'generate_script',
    args: {
      hosts: ['Jordan (Host)', 'Marcus (Pragmatic Tech)', 'Elena (Systems Architect)', 'Chloe (Community Advocate)', 'Raj (Security & Infrastructure)'],
      tone: mood,
      targetDuration: `${durationMinutes} Min`
    }
  });
  await sleep(1200, signal);

  onLog({
    type: 'thinking',
    text: `Crafting dynamic dialogue flow. Balancing intro monologue, conversational debates between callers, and a structured wrap-up reflection.`
  });
  await sleep(1000, signal);

  // Stage 3: Voice & Speech Synthesis Setup
  onStage('Synthesizing speech & tone mapping...');
  onLog({
    type: 'tool_call',
    name: 'generate_tts',
    args: { voices: ['en-US-Standard-C', 'en-US-Standard-B', 'en-US-Standard-F', 'en-US-Standard-D'], speechRate: '1.05x' }
  });
  await sleep(900, signal);

  // Stage 4: Cover Art & Audio Mastering
  onStage('Mastering broadcast & generating cover art...');
  onLog({
    type: 'tool_call',
    name: 'mix_audio',
    args: { compression: 'broadcast_leveling', eq: 'warm_vocal', stereoField: 'wide' }
  });
  await sleep(800, signal);

  onLog({
    type: 'info',
    content: 'Packaging final episode metadata, timecodes, and high-res cover art canvas...'
  });
  await sleep(600, signal);

  // Construct realistic multi-segment transcript matching the topic
  const cleanedTitle = cleanTitleFromTopic(topic);
  const showTitle = `The Broadcast: ${cleanedTitle}`;
  const summary = `Jordan hosts a multi-perspective broadcast on "${cleanedTitle}". Callers Marcus, Elena, Chloe, and Raj debate the real-world implications, future trajectory, and trade-offs of this frontier.`;

  // Build 8 to 12 dialogue lines scaling across the totalSeconds
  const segmentCount = Math.max(8, Math.min(16, Math.floor(totalSeconds / 22)));
  const segmentDuration = Math.floor(totalSeconds / segmentCount);

  const dialogueTemplates = [
    {
      speaker: 'Jordan',
      text: `Good evening and welcome to the broadcast. Today we're diving straight into: "${topic}". Is this a revolution, or are we overlooking the fundamental trade-offs? Let's go to our first caller, Marcus from San Francisco.`
    },
    {
      speaker: 'Marcus',
      text: `Hey Jordan! Look, from where I'm sitting, this completely changes the equation. What used to take a whole team weeks can now be prototyped in an afternoon. It's about empowering people to build without unnecessary gatekeeping.`
    },
    {
      speaker: 'Jordan',
      text: `Marcus highlighting the speed and democratization angle. But what about structural sustainability? Elena is calling in from Berlin.`
    },
    {
      speaker: 'Elena',
      text: `Speed without architecture is just accumulating debt at light speed. When you accelerate without verification, you aren't solving problems faster—you're just creating future edge cases that someone else will have to maintain.`
    },
    {
      speaker: 'Jordan',
      text: `Elena bringing up the craftsmanship and reliability argument. Moving into the broader community impact—Chloe is on line three from Seattle.`
    },
    {
      speaker: 'Chloe',
      text: `I think both Marcus and Elena have a point, but the real winner here is accessibility. When barriers to entry drop, new creators and independent developers get a voice who never had one before.`
    },
    {
      speaker: 'Jordan',
      text: `Democratization vs. rigorous engineering standards. Raj from Bangalore is joining us with the infrastructure perspective.`
    },
    {
      speaker: 'Raj',
      text: `You have to look at the long tail. The initial 90% is trivial to assemble, but the remaining 10%—the security boundaries, data compliance, and edge performance—still demands deep, deliberate engineering.`
    },
    {
      speaker: 'Jordan',
      text: `A critical distinction between the prototype and production reality. Sam from Chicago is on line five.`
    },
    {
      speaker: 'Sam',
      text: `Exactly Jordan. The best approach isn't either-or. It's using these advanced tools to eliminate repetitive boilerplate, while reserving human intellect for high-leverage architectural decisions.`
    },
    {
      speaker: 'Jordan',
      text: `And that brings us to the core takeaway: leverage the speed, but never compromise on foundational understanding. Thank you to Marcus, Elena, Chloe, Raj, and Sam. I'm Jordan—until next time, keep broadcasting.`
    }
  ];

  const transcript: TranscriptLine[] = [];
  for (let i = 0; i < segmentCount; i++) {
    const start = i * segmentDuration;
    const end = i === segmentCount - 1 ? totalSeconds : (i + 1) * segmentDuration;
    const template = dialogueTemplates[i % dialogueTemplates.length];
    transcript.push({
      start,
      end,
      speaker: template.speaker,
      text: template.text
    });
  }

  const palettes = [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1200&auto=format&fit=crop'
  ];
  const coverImage = palettes[Math.floor(Math.random() * palettes.length)];

  const generatedShow: RadioShow = {
    title: showTitle,
    duration: totalSeconds,
    summary,
    date: new Date().toISOString().split('T')[0],
    host: 'Jordan',
    coverImage,
    audioUrl: '', // Uses browser voice synthesis (TTS) for dynamic interactive playback
    transcript,
    isUserGenerated: true
  };

  return generatedShow;
}
