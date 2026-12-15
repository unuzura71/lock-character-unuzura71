// Lock the Character, Lock the Look: one dense, reusable AI video formula
// that keeps an original animated character (Pip) recognizable in every shot.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = [
  "LOCK PIP, LOCK LOOK",
  "1 REF: front/side/3-4, 6 expressions, 4 poses, palette (teal/mustard/red). Save PIP_REF.png; never text alone.",
  '2 ANCHOR (verbatim, every prompt): "same Pip, teal bob, amber eyes, left-cheek freckle, mustard hoodie, red sneakers, 4-head chibi, flat 2D, thick outline." Negative: new hair/eyes/outfit, extra fingers, morph, text.',
  "3 SHOT: [anchor]+[action/emotion]+[CU/MS/WS, lens, move]+[place/time]+[light]+[style]; 1 action, 3-5s.",
  "4 CONTINUITY: fixed seed, ref .75-.9, same LoRA/adapter if supported; lock wardrobe/props/bg palette; end-frame=next start; cut on motion, match eyeline/direction.",
  "5 SOUND: one voice (age/pitch/accent/pace); dialogue/TTS first, ≤12 chars/s, .3s pauses; viseme lip-sync to waveform; voice -14 LUFS, music -24 ducked, room tone+SFX.",
  "6 QC: upscale 2x, interpolate 24fps, deflicker, fix hands/eyes; check vs ref; export 1080x1920 H.264 CRF18.",
  "7 FIX: drift=ref↑ motion↓; flicker=same seed+deflicker; sync=re-time to audio; muddy=music -3dB.",
].join("\n");

// Guard the gate before writing: 1-1000 Unicode characters, not only whitespace.
// Count code points (not UTF-16 units) so arrows and ≤ weigh one character each,
// and leave headroom for the trailing newline written below.
const chars = [...formula].length;
if (chars < 1 || chars + 1 > 1000 || formula.trim().length === 0) {
  throw new Error(`entry out of gate: ${chars} chars (+ newline)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula + "\n", "utf8");
