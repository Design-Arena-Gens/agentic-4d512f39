import { NextRequest, NextResponse } from 'next/server';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    if (!message) {
      return NextResponse.json(
        { success: false, error: 'Message is required' },
        { status: 400 }
      );
    }

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simple AI command processor
    const response = generateAIResponse(message, history);

    return NextResponse.json({
      success: true,
      response,
    });
  } catch (error) {
    console.error('Error in chat:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function generateAIResponse(message: string, history: ChatMessage[]): string {
  const lowerMessage = message.toLowerCase();

  // Command handling
  if (lowerMessage.includes('help') || lowerMessage.includes('command')) {
    return `Available commands and features:

📹 **Video Generation Commands:**
- "Generate a video of [description]" - Create a video
- "Change duration to [8/60/180/300/600] seconds" - Set video length
- "Use [16:9/9:16] aspect ratio" - Change video format

⏱️ **Duration Options:**
- 8 seconds - Quick clips
- 60 seconds (1 min) - Short content
- 3 minutes - Medium videos
- 5 minutes - Long content
- 10 minutes - Extended videos

📐 **Aspect Ratios:**
- 16:9 - Landscape (YouTube, TV)
- 9:16 - Portrait (TikTok, Reels)

💡 **Tips:**
- Be specific in your video descriptions
- Include details like lighting, mood, and action
- Mention camera angles for better results`;
  }

  if (lowerMessage.includes('duration') || lowerMessage.includes('length')) {
    return `I can help you with video duration! We support:
- 8 seconds for quick clips
- 60 seconds for short videos
- 3 minutes for medium content
- 5 minutes for longer videos
- 10 minutes for extended content

Choose the duration that best fits your content needs!`;
  }

  if (lowerMessage.includes('aspect ratio') || lowerMessage.includes('16:9') || lowerMessage.includes('9:16')) {
    return `We support two aspect ratios:

📺 **16:9 (Landscape)** - Perfect for:
- YouTube videos
- Television content
- Desktop viewing
- Presentations

📱 **9:16 (Portrait)** - Ideal for:
- TikTok
- Instagram Reels
- Snapchat
- Mobile-first content

Choose based on where you'll share your video!`;
  }

  if (lowerMessage.includes('veo3') || lowerMessage.includes('what is')) {
    return `Veo3 is an advanced AI video generation technology that creates high-quality videos from text descriptions. It can understand complex prompts and generate realistic, coherent video content with various durations and aspect ratios.`;
  }

  if (lowerMessage.includes('tip') || lowerMessage.includes('suggestion') || lowerMessage.includes('how to')) {
    return `Here are some tips for generating great videos:

✨ **Be Descriptive:**
- Include specific details about what you want to see
- Mention lighting (e.g., "sunset lighting", "studio lights")
- Describe the mood or atmosphere

🎬 **Technical Details:**
- Specify camera movements (pan, zoom, tilt)
- Mention camera angles (close-up, wide shot, aerial)
- Include action words (running, dancing, flowing)

🎨 **Style & Quality:**
- Reference art styles if desired
- Mention quality (cinematic, professional, artistic)
- Include color preferences

Example: "A golden retriever running through a sunflower field at sunset, cinematic wide shot, warm golden lighting, slow motion"`;
  }

  if (lowerMessage.includes('example') || lowerMessage.includes('sample')) {
    return `Here are some example prompts:

🌅 Nature: "Ocean waves crashing on rocky shore at sunset, aerial drone shot, golden hour lighting, 4K quality"

🏙️ Urban: "Time-lapse of busy city intersection at night, neon lights, rain reflections, cinematic style"

🎨 Creative: "Abstract colorful paint splashing in slow motion against black background, high speed camera"

🐾 Animals: "Hummingbird hovering near red flowers, macro close-up, natural lighting, garden setting"

🎭 Action: "Professional dancer performing contemporary dance in empty warehouse, dramatic side lighting, fluid movements"`;
  }

  // Default conversational response
  const responses = [
    "I'm here to help you create amazing AI-generated videos! What would you like to create?",
    "That's an interesting question! For video generation, try describing what you'd like to see in detail.",
    "I can assist you with video generation settings and tips. What aspect would you like to know more about?",
    "Feel free to ask me about video durations, aspect ratios, or get tips for better prompts!",
    "I'm your AI video assistant! Ask me about commands, features, or get creative suggestions.",
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}
