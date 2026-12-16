import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    // Ambil credential berdasarkan ID
    const { data, error } = await supabase
      .from("awards_certifications")
      .select("credential_url")
      .eq("id", id)
      .eq("type", "certification")
      .single();

    if (error || !data?.credential_url) {
      return new NextResponse("Credential not found", {
        status: 404,
      });
    }

    const path = data.credential_url;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;

    let fileUrl: URL;

    if (/^https?:\/\//i.test(path)) {
      fileUrl = new URL(path);

      // Pastikan URL berasal dari Supabase Storage milik sendiri
      const baseUrl = new URL(supabaseUrl);

      if (
        fileUrl.origin !== baseUrl.origin ||
        !fileUrl.pathname.startsWith(
          "/storage/v1/object/public/portfolio/"
        )
      ) {
        return new NextResponse("Invalid storage path", {
          status: 400,
        });
      }
    } else {
      const filePath = path
        .replace(/^\/+/, "")
        .replace(/^portfolio\//, "")
        .replace(/^storage\/v1\/object\/public\/portfolio\//, "");

      const { data: publicData } = supabase.storage
        .from("portfolio")
        .getPublicUrl(filePath);

      fileUrl = new URL(publicData.publicUrl);
    }

    const response = await fetch(fileUrl.toString(), {
      cache: "no-store",
    });

    if (!response.ok || !response.body) {
      return new NextResponse("File not found", {
        status: 404,
      });
    }

    return new NextResponse(response.body, {
      headers: {
        "Content-Type":
          response.headers.get("content-type") ||
          "application/octet-stream",
        "Content-Disposition": "inline",
        "Cache-Control": "public, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Credential proxy error:", error);

    return new NextResponse("Internal server error", {
      status: 500,
    });
  }
}