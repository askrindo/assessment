/**
 * SIMETA — Cloudflare Worker `/tts` Studio Neural Voice Snippet
 * ------------------------------------------------------------
 * Tambahkan handler `handleTtsRequest(request, env)` ini ke Worker proxy
 * `simeta-ai-proxy` agar panggilan AI Voice Call di Virtual Office
 * otomatis memakai suara Studio Neural (Gemini 2.5 Flash TTS / OpenAI TTS)
 * alih-alih fallback suara Web Speech OS.
 *
 * Cara Pasang (1 menit di Cloudflare Dashboard -> Workers -> Edit Code):
 * 1. Pastikan `OPTIONS` (preflight) mengizinkan header `X-Simeta-Client`.
 * 2. Di dalam `export default { async fetch(request, env) { ... } }`, tambahkan:
 *      const url = new URL(request.url);
 *      if (request.method === "POST" && url.pathname === "/tts") {
 *        return handleTtsRequest(request, env);
 *      }
 * 3. Secret yang dibutuhkan di Worker: `GEMINI_API_KEY` (sudah aktif di worker saat ini)
 *    atau opsional `OPENAI_API_KEY`.
 */

const TTS_CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Simeta-Client",
  "Access-Control-Max-Age": "86400"
};

function jsonTts(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...TTS_CORS_HEADERS, "Content-Type": "application/json; charset=utf-8" }
  });
}

async function handleTtsRequest(request, env) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: TTS_CORS_HEADERS });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonTts({ ok: false, error: "Invalid JSON body" }, 400);
  }

  const rawText = String((body && body.text) || "").trim().slice(0, 1200);
  if (!rawText) {
    return jsonTts({ ok: false, error: "Missing text" }, 400);
  }

  const gender = body && body.gender === "male" ? "male" : "female";
  const lang = body && body.lang === "en" ? "en" : "id-ID";

  // Prioritas 1: Gemini 2.5 Flash Native Audio TTS (menggunakan GEMINI_API_KEY server)
  const geminiKey = env.GEMINI_API_KEY || env.GOOGLE_API_KEY;
  if (geminiKey) {
    const voiceName = gender === "male" ? "Charon" : "Kore";
    const styleCue =
      lang === "en"
        ? "Speak naturally in warm, clear conversational English like a professional colleague on a voice call:"
        : "Ucapkan dengan intonasi alami, hangat, jelas, seperti rekan kerja profesional di Indonesia saat telepon rapat (tidak kaku seperti robot):";

    const gmRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${styleCue}\n${rawText}` }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName }
              }
            }
          }
        })
      }
    );

    if (gmRes.ok) {
      const gmJson = await gmRes.json().catch(() => null);
      const inlineAudio =
        gmJson &&
        gmJson.candidates &&
        gmJson.candidates[0] &&
        gmJson.candidates[0].content &&
        Array.isArray(gmJson.candidates[0].content.parts)
          ? gmJson.candidates[0].content.parts.find((p) => p.inlineData && p.inlineData.data)
          : null;

      if (inlineAudio && inlineAudio.inlineData) {
        return jsonTts({
          ok: true,
          provider: "gemini-tts",
          voice: voiceName,
          audioBase64: inlineAudio.inlineData.data,
          mimeType: inlineAudio.inlineData.mimeType || "audio/L16;rate=24000"
        });
      }
    }
  }

  // Prioritas 2: OpenAI TTS Fallback (jika env.OPENAI_API_KEY tersedia)
  if (env.OPENAI_API_KEY) {
    const oaRes = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "tts-1",
        voice: gender === "male" ? "onyx" : "nova",
        input: rawText,
        response_format: "mp3"
      })
    });
    if (oaRes.ok) {
      return new Response(oaRes.body, {
        status: 200,
        headers: { ...TTS_CORS_HEADERS, "Content-Type": "audio/mpeg", "Cache-Control": "no-store" }
      });
    }
  }

  return jsonTts({ ok: false, error: "No server TTS key configured or upstream error" }, 502);
}
