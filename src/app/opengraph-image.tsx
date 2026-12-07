import { ImageResponse } from "next/og";

export const alt =
  "Nursing Alga Next — structured nursing courses, test series and exam preparation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a1628",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "68px 68px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -80,
            width: 460,
            height: 460,
            borderRadius: 9999,
            background: "rgba(15,169,140,0.22)",
            filter: "blur(90px)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 15,
              background: "#f6f4ee",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
              color: "#0a1628",
            }}
          >
            N
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#f6f4ee", fontSize: 24, fontWeight: 600 }}>
              Nursing Alga Next
            </div>
            <div
              style={{
                color: "rgba(246,244,238,0.45)",
                fontSize: 13,
                letterSpacing: 4,
                marginTop: 6,
              }}
            >
              NNL · NURSING EDUCATION
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#f6f4ee",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.03,
              letterSpacing: -3,
              maxWidth: 900,
            }}
          >
            Your Nursing Journey.
          </div>
          <div
            style={{
              color: "#7fdfc9",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.03,
              letterSpacing: -3,
            }}
          >
            Your Next Achievement.
          </div>
          <div
            style={{
              color: "rgba(246,244,238,0.55)",
              fontSize: 25,
              marginTop: 26,
              maxWidth: 760,
            }}
          >
            Structured courses · Exam-focused test series · Study materials
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(246,244,238,0.14)",
            paddingTop: 26,
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            {["NORCET", "Nursing Officer", "PGIMER", "SGPGI"].map((tag) => (
              <div
                key={tag}
                style={{
                  border: "1px solid rgba(246,244,238,0.2)",
                  borderRadius: 999,
                  padding: "8px 18px",
                  color: "rgba(246,244,238,0.7)",
                  fontSize: 17,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ color: "rgba(246,244,238,0.45)", fontSize: 18, letterSpacing: 3 }}>
            LEARN · PRACTICE · PROGRESS
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
