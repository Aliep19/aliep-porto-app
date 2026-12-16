import { NextResponse } from "next/server";

export async function GET() {
  const supabaseUrl =
    "https://rwehdcjokhgomtcjmppr.supabase.co/storage/v1/object/public/portfolio/resume/resume.pdf";

  try {
    const response = await fetch(supabaseUrl, {
      cache: "no-store",
    });

    if (!response.ok) {
      return new NextResponse("Resume not found", {
        status: 404,
      });
    }

    const pdf = await response.arrayBuffer();

    return new NextResponse(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="resume.pdf"',
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new NextResponse("Failed to load resume", {
      status: 500,
    });
  }
}