import { NextResponse } from "next/server";
/* Node 22 has global fetch; no extra dep needed */;

const DRIVE_FILE_ID = "1yxGhOJZ-xQML6_63vcewTWq_NpHjJmXW";

export const GET = async () => {
  try {
    const url = `https://drive.usercontent.google.com/download?id=${DRIVE_FILE_ID}&export=download&confirm=t`;

    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
        Accept: "*/*",
      },
    });

    if (!response.ok) {
      console.error(`Drive download failed: ${response.status} ${response.statusText}`);
      return new NextResponse(
        JSON.stringify({ error: "Failed to download APK" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // Determine filename
    let filename = "NursingAglaLive.apk";
    const cd = response.headers.get("content-disposition");
    if (cd && cd.includes("filename=")) {
      const match = cd.match(/filename[^=]*=(['"])(.+)\1/);
      if (match) filename = match[2].replace(/["']/g, "");
    }

    const apkBuffer = await response.arrayBuffer();

    return new NextResponse(apkBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.android.package-archive",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  } catch (error) {
    console.error("Download API error:", error);
    return new NextResponse(
      JSON.stringify({ error: "Failed to download APK" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};