import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { prompt, duration, aspectRatio } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { success: false, error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Simulate video generation with a delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Generate a demo video URL
    // In production, this would call the actual Veo3 API
    const demoVideos = {
      '16:9': 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      '9:16': 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    };

    const videoUrl = demoVideos[aspectRatio as keyof typeof demoVideos];

    return NextResponse.json({
      success: true,
      videoUrl,
      metadata: {
        prompt,
        duration,
        aspectRatio,
        generatedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error generating video:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
