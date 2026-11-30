import { NextResponse, type NextRequest } from "next/server";
import { processPassportPhoto } from "@/lib/passport-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get("image") || formData.get("file");

    if (!image || !(image instanceof Blob)) {
      return NextResponse.json(
        { status: "error", error: "Bitte wählen Sie eine gültige Bilddatei (JPG, PNG oder WebP) aus." },
        { status: 400 }
      );
    }

    const countryCode =
      (formData.get("country_code") as string) ||
      (formData.get("country") as string) ||
      "DE";
    const documentType = (formData.get("document_type") as string) || "passport";

    const fileName =
      image instanceof File && image.name ? image.name : `passfoto_${Date.now()}.jpg`;
    const mimeType = (image instanceof File && image.type) || image.type || "image/jpeg";

    const buffer = Buffer.from(await image.arrayBuffer());

    const result = await processPassportPhoto(
      buffer,
      fileName,
      { country_code: countryCode, document_type: documentType },
      mimeType
    );

    if (result.status === "error" || result.error) {
      return NextResponse.json(
        {
          status: "error",
          error:
            result.error ||
            result.message ||
            "Das Foto konnte nicht biometrisch zugeschnitten werden. Bitte laden Sie eine gerade Frontalaufnahme hoch.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Interner Serverfehler";
    return NextResponse.json({ status: "error", error: message }, { status: 500 });
  }
}
