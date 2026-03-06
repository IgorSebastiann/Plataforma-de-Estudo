import { NextResponse } from "next/server";
import fs from "fs-extra";
import path from "path";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const videoFile = formData.get("file");

    if (!videoFile || videoFile.size === 0 || typeof videoFile === 'string') {
      return NextResponse.json({ error: "No video file provided" }, { status: 400 });
    }

    const bytes = await videoFile.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(videoFile.name) || '.mp4';
    const filename = `video-${uniqueSuffix}${ext}`;
    
    // Save to public/uploads/videos
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'videos');
    await fs.ensureDir(uploadDir);
    
    const filePath = path.join(uploadDir, filename);
    await fs.writeFile(filePath, buffer);

    return NextResponse.json({ url: `/uploads/videos/${filename}` }, { status: 200 });

  } catch (error) {
    console.error("Upload Error API:", error);
    return NextResponse.json({ error: "Falha ao processar o vídeo." }, { status: 500 });
  }
}
