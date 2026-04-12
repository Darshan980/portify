import { useState, useEffect } from "react";
import Chessboard from "./../../../components/ChessBoard";

const T = {
  bg:      "#0d0f14",
  bg2:     "#13161e",
  bg3:     "#1a1f2b",
  bg4:     "#222736",
  border:  "#252b3a",
  text:    "#e8eaf0",
  textDim: "#6b7280",
  textMid: "#9ca3af",
  green:   "#4ade80",
  gold:    "#f5c842",
  goldDim: "#c9a227",
  red:     "#ef4444",
  blue:    "#60a5fa",
  purple:  "#a78bfa",
  orange:  "#fb923c",
  teal:    "#2dd4bf",
};

const KEYFRAMES = `
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes pop { 0% { transform:scale(0.85); opacity:0; } 60% { transform:scale(1.06); } 100% { transform:scale(1); opacity:1; } }
  @keyframes pulse { 0%,100% { opacity:0.5; } 50% { opacity:1; } }
  @keyframes shake { 0%,100% { transform:translateX(0); } 25% { transform:translateX(-6px); } 75% { transform:translateX(6px); } }
  @keyframes correctBounce { 0% { transform:scale(1); } 40% { transform:scale(1.12); } 100% { transform:scale(1); } }
  @keyframes glow { 0%,100% { box-shadow:0 0 0 0 transparent; } 50% { box-shadow:0 0 20px 4px rgba(245,200,66,0.25); } }
`;

const E5_HANGING: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f1:"wB",f3:"wN",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const E5_DEFENDED: any = {
  ...E5_HANGING,
  b8:undefined, c6:"bN",
};
const HANGING_KNIGHT: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",h8:"bR",
  f6:"bN",
};
const E4_DEFENDED: any = {
  a2:"wP",b2:"wP",c2:"wP",d3:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const FOR_NC6: any = { ...E5_HANGING };
const FOR_D3: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c6:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const OVERPROTECT: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c6:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const HANGING_BISHOP: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c6:"bN",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
  g4:"bB",
};
const TWO_LOOSE: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
  c6:"bN", c5:"bB",
};
const TEMPO_ATTACK: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f1:"wB",f3:"wN",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
  b4:"bN",
};
const SAFE_VS_BLUNDER_A: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",c3:"wN",c1:"wB",d1:"wQ",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c6:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const SAFE_VS_BLUNDER_B: any = {
  ...E5_HANGING,
  g1:undefined, g5:"wN",
};

const SECTIONS = [
  {
    id: "identify", label: "Identifying Hanging Pieces", icon: "🎯", color: T.teal,
    desc: "Spot loose pieces before they're captured",
    lessons: [
      {
        id: "i1", title: "Spot the Loose Piece", type: "piece_highlight",
        question: "After 1.e4 e5 2.Nf3, tap the pawn that is completely undefended.",
        position: E5_HANGING,
        pieceHighlights: {
          e5: { icon: "♟", color: T.red, label: "e5 Pawn — Undefended!", text: "The e5 pawn has no defender! No black piece is behind it or protecting it. White's Nf3 can take it with Nxe5 for free. Always count defenders!", squares: { e5:"red", f3:"orange" } },
          e4: { icon: "♟", color: T.green, label: "e4 Pawn — Safe", text: "The e4 pawn IS defended — by the Nf3 knight. One attacker (none yet) vs one defender. Safe for now.", squares: { e4:"green", f3:"teal" } },
        },
        highlights: {},
        explanation: "Before every move, scan the board: does my opponent have any undefended pieces? Count attackers vs defenders for each piece. If attackers > defenders, capture is profitable.",
      },
      {
        id: "i2", title: "Capture the Free Piece", type: "click_move",
        question: "Black's knight on f6 is completely undefended. Capture it with Nxf6!",
        position: HANGING_KNIGHT,
        correctMoves: [{ from:"f3", to:"f6" }],
        highlights: { f6:"red", f3:"gold" },
        explanation: "Nxf6 wins a free knight! After Black recaptures with gxf6, White is up material. Spotting and capturing hanging pieces is the most fundamental tactic in chess — it decides the majority of beginner games.",
      },
      {
        id: "i3", title: "Safe vs Hanging", type: "compare",
        question: "In one position the e5 pawn is undefended, in the other it's protected. Which is safe?",
        options: [
          { label: "e5 Undefended", position: E5_HANGING, isCorrect: false, wrongFeedback: "No piece defends e5 — it can be captured for free!" },
          { label: "e5 Defended by Nc6", position: E5_DEFENDED, isCorrect: true, highlights: { c6:"green", e5:"green" } },
        ],
        explanation: "Nc6 defends e5 — if White plays Nxe5, Black plays Nxe5 and the trade is even. Always make sure your pieces have defenders before leaving them on active squares.",
      },
    ],
  },
  {
    id: "defend", label: "How to Defend", icon: "🛡️", color: T.green,
    desc: "Protect your pieces efficiently",
    lessons: [
      {
        id: "d1", title: "Develop and Defend", type: "click_move",
        question: "The e5 pawn is hanging. Play Nc6 — it develops a piece AND defends e5 in one move!",
        position: FOR_NC6,
        correctMoves: [{ from:"b8", to:"c6" }],
        highlights: { b8:"gold", c6:"green", e5:"teal" },
        explanation: "Nc6 is the ideal response: it develops a new piece, defends the e5 pawn from Nf3, and fights for the center. The best defensive moves are the ones that improve your position at the same time.",
      },
      {
        id: "d2", title: "Pawn Protects the Bishop", type: "click_move",
        question: "Your Bc4 is under pressure. Play d3 to add pawn support and solidify your center!",
        position: FOR_D3,
        correctMoves: [{ from:"d2", to:"d3" }],
        highlights: { d2:"gold", d3:"green", c4:"teal" },
        explanation: "d3 does double duty: it defends the e4 pawn against Nc6 pressure AND keeps the Bc4 bishop protected with a solid pawn chain. Defending with pawns is efficient — pawns are cheap defenders.",
      },
      {
        id: "d3", title: "Overprotect the Key Square", type: "animated_move",
        question: "Add a second defender to e4 — play Nc3! The more defenders on a key pawn, the safer it is.",
        position: OVERPROTECT,
        correctMoves: [{ from:"b1", to:"c3" }],
        highlights: {},
        revealSequence: [
          { label: "Two Defenders on e4", icon: "🛡️", text: "Now both Nf3 AND Nc3 defend the e4 pawn. Black's Nc6 attacks it once — you defend it twice. This is overprotection: more defenders than attackers.", color: T.green, bg: "rgba(74,222,128,0.08)", highlights: { c3:"teal", f3:"teal", e4:"green", c6:"red" }, duration: 3200 },
          { label: "Rock Solid Center", icon: "🏰", text: "With e4 overprotected, you can focus on other plans. Your opponent can't win the pawn no matter how many pieces they pile onto it.", color: T.teal, bg: "rgba(45,212,191,0.08)", highlights: { e4:"green", c3:"green", f3:"green" }, duration: 3200 },
          { label: "Develop While Defending", icon: "⚡", text: "Nc3 develops a new piece AND defends e4. Always look for moves that do multiple things at once — defense and development together.", color: T.gold, bg: "rgba(245,200,66,0.08)", highlights: { c3:"gold", b1:"gold" }, duration: 3200 },
        ],
        explanation: "Overprotection means having more defenders than your opponent has attackers. Key squares and pawns should be protected several times over, preventing any tactical shot from working.",
      },
    ],
  },
  {
    id: "punish", label: "Punishing Opponents", icon: "⚔️", color: T.orange,
    desc: "Exploit loose pieces to win material",
    lessons: [
      {
        id: "p1", title: "Win the Hanging Bishop", type: "click_move",
        question: "Black's bishop on g4 has no defender. Capture it with Nxg4 to win a free piece!",
        position: HANGING_BISHOP,
        correctMoves: [{ from:"f3", to:"g4" }],
        highlights: { f3:"gold", g4:"red" },
        explanation: "Nxg4 wins a free bishop. No black piece defends g4, so after Nxg4, Black loses material no matter what. Scan for undefended pieces before every move — this habit wins countless games.",
      },
      {
        id: "p2", title: "Fork Two Loose Pieces", type: "click_move",
        question: "Black's Nc6 and Bc5 are both undefended. Play Nd5 — a knight fork attacking both!",
        position: TWO_LOOSE,
        correctMoves: [{ from:"f3", to:"d5" }],
        highlights: { f3:"gold", d5:"green", c6:"red", c5:"red" },
        explanation: "Nd5 attacks both Nc6 and Bc5 simultaneously. Black can only save one — White wins the other for free. Undefended pieces are especially vulnerable to forks because there's no 'backup' to capture with.",
      },
      {
        id: "p3", title: "Develop and Attack Loose Piece", type: "animated_move",
        question: "Black's knight on b4 is undefended. Develop Nc3 — it attacks the knight AND develops a piece!",
        position: TEMPO_ATTACK,
        correctMoves: [{ from:"b1", to:"c3" }],
        highlights: {},
        revealSequence: [
          { label: "Development + Attack", icon: "⚡", text: "Nc3 develops a new piece AND attacks the undefended b4 knight. Black must spend a tempo saving it. Two-in-one: development with a threat!", color: T.orange, bg: "rgba(251,146,60,0.08)", highlights: { c3:"teal", b4:"red" }, duration: 3200 },
          { label: "Forcing the Response", icon: "⚔️", text: "Black must respond to the Nc3 threat — retreat the knight or lose it. While Black reacts, White continues developing. Gaining tempo by attacking loose pieces is a key opening skill.", color: T.gold, bg: "rgba(245,200,66,0.08)", highlights: { b4:"red", c3:"gold", c6:"orange" }, duration: 3200 },
        ],
        explanation: "The best attacks combine development with threats. Nc3 here is a tempo-gaining move: it develops a piece AND forces Black to react, losing their turn to develop. Look for moves that make your opponent respond.",
      },
    ],
  },
  {
    id: "mistakes", label: "Common Mistakes", icon: "⚠️", color: T.red,
    desc: "Don't leave your pieces hanging",
    lessons: [
      {
        id: "m1", title: "Safe Move vs Blunder", type: "compare",
        question: "One move develops safely, the other leaves e4 undefended. Which is better?",
        options: [
          { label: "Ng5 — e4 Undefended!", position: SAFE_VS_BLUNDER_B, isCorrect: false, wrongFeedback: "Ng5 removes the only defender of e4 — Black can take it for free!" },
          { label: "Nc3 — e4 Defended", position: SAFE_VS_BLUNDER_A, isCorrect: true, highlights: { c3:"green", e4:"green" } },
        ],
        explanation: "Before moving a piece, ask: does moving it leave another piece undefended? Ng5 moves the only Nf3 defender of e4, allowing Black to play Nxe4 for free. Nc3 adds a defender without creating weaknesses.",
      },
      {
        id: "m2", title: "Spot the Blunder", type: "piece_highlight",
        question: "Black just played Bg4. Tap every undefended piece on the board.",
        position: HANGING_BISHOP,
        pieceHighlights: {
          g4: { icon: "♗", color: T.red, label: "Bg4 — Undefended!", text: "The black bishop on g4 has no defender. No black piece can recapture if White plays Nxg4. This is a free piece — take it immediately!", squares: { g4:"red", f3:"orange" } },
        },
        highlights: {},
        explanation: "Always perform a 'blunder check' before completing your move: look at every piece on the board and count defenders vs attackers. If any piece has zero defenders, it's in danger. Your opponent should check this too — and they just forgot!",
      },
      {
        id: "m3", title: "Choose the Safer Plan", type: "click_move",
        question: "You need to develop. Play d3 — it develops the pawn structure AND defends e4 against the Nc6 pressure.",
        position: FOR_D3,
        correctMoves: [{ from:"d2", to:"d3" }],
        highlights: { d2:"gold", d3:"green" },
        explanation: "When choosing between two developing moves, prefer the one that also addresses potential threats. d3 solidifies the center and ensures e4 is never hanging. Good opening play is about developing AND keeping all pieces safe at the same time.",
      },
    ],
  },
];

const ALL_LESSONS = SECTIONS.flatMap((s, si) =>
  s.lessons.map(l => ({ ...l, sectionIdx: si, sectionColor: s.color, sectionLabel: s.label }))
);

function applyMove(from: string, to: string, p: any) {
  const np = { ...p };
  const pc = np[from]; delete np[from]; np[to] = pc;
  if (from === "e1" && to === "g1" && np["h1"] === "wR") { np["f1"] = "wR"; delete np["h1"]; }
  if (from === "e1" && to === "c1" && np["a1"] === "wR") { np["d1"] = "wR"; delete np["a1"]; }
  if (from === "e8" && to === "g8" && np["h8"] === "bR") { np["f8"] = "bR"; delete np["h8"]; }
  if (from === "e8" && to === "c8" && np["a8"] === "bR") { np["d8"] = "bR"; delete np["a8"]; }
  return np;
}

function PuzzleShell({ children, lesson, status, revealed, onComplete }: any) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:12, alignItems:"center", width:"100%" }}>
      {children}
      {status !== "idle" && (
        <div style={{ width:"100%", maxWidth:360, padding:"10px 14px", borderRadius:10, background: status === "correct" ? "rgba(74,222,128,0.10)" : "rgba(239,68,68,0.10)", border: `1px solid ${status === "correct" ? T.green : T.red}40`, display:"flex", alignItems:"center", gap:8, animation:"fadeUp 0.25s ease" }}>
          <span style={{ fontSize:18 }}>{status === "correct" ? "✓" : "✗"}</span>
          <span style={{ fontSize:12, fontWeight:600, color: status === "correct" ? T.green : T.red }}>{status === "correct" ? (lesson.correctFeedback || "Excellent! That's the right idea.") : "Not quite — try again!"}</span>
        </div>
      )}
      {revealed && (
        <div style={{ width:"100%", maxWidth:360, background:T.bg2, border:`1px solid ${T.border}`, borderLeft:`3px solid ${T.gold}`, borderRadius:10, padding:"12px 14px", animation:"fadeUp 0.4s ease" }}>
          <div style={{ fontSize:10, color:T.gold, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Key Idea</div>
          <div style={{ fontSize:13, color:T.text, lineHeight:1.65 }}>{lesson.explanation}</div>
        </div>
      )}
      {revealed && (
        <button onClick={onComplete} style={{ width:"100%", maxWidth:360, padding:"14px", borderRadius:12, background:`linear-gradient(135deg, ${T.gold}22, ${T.gold}10)`, border:`1px solid ${T.gold}50`, color:T.gold, fontSize:14, fontWeight:800, cursor:"pointer", letterSpacing:0.5, display:"flex", alignItems:"center", justifyContent:"center", gap:8, animation:"fadeUp 0.5s 0.1s both" }}>
          Continue<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke={T.gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      )}
    </div>
  );
}

function ComparePuzzle({ lesson, onComplete }: any) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => { setChosen(null); setFeedback(null); setRevealed(false); }, [lesson.id]);
  function handlePick(idx: number) {
    if (revealed) return;
    const opt = lesson.options[idx];
    if (opt.isCorrect) { setChosen(idx); setRevealed(true); }
    else { setChosen(idx); setFeedback(opt.wrongFeedback || "Not this one — look more carefully!"); setTimeout(() => { setChosen(null); setFeedback(null); }, 1200); }
  }
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14, alignItems:"center", width:"100%" }}>
      {lesson.options.map((opt: any, idx: number) => {
        const isChosen = chosen === idx; const isCorrect = opt.isCorrect;
        const border = revealed ? isCorrect ? `2px solid ${T.green}` : `2px solid ${T.red}` : isChosen ? `2px solid ${T.red}` : `1px solid ${T.border}`;
        return (
          <div key={idx} onClick={() => handlePick(idx)} style={{ width:"100%", maxWidth:360, borderRadius:12, overflow:"hidden", border, cursor: revealed ? "default" : "pointer", transition:"border 0.2s", animation: revealed && isCorrect ? "correctBounce 0.4s ease" : "none" }}>
            <div style={{ padding:"6px 12px", fontSize:10, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase", background: revealed ? (isCorrect ? `${T.green}20` : `${T.red}20`) : T.bg3, color: revealed ? (isCorrect ? T.green : T.red) : T.textDim }}>{opt.label}</div>
            <Chessboard position={opt.position} squareHighlights={revealed && isCorrect ? (opt.highlights || {}) : {}} />
          </div>
        );
      })}
      {feedback && !revealed && <div style={{ fontSize:12, color:T.orange, animation:"fadeUp 0.2s ease" }}>{feedback}</div>}
      {!revealed && !feedback && <div style={{ fontSize:12, color:T.textDim }}>Tap the correct position</div>}
      {revealed && (
        <>
          <div style={{ width:"100%", maxWidth:360, background:T.bg2, border:`1px solid ${T.border}`, borderLeft:`3px solid ${T.gold}`, borderRadius:10, padding:"12px 14px", animation:"fadeUp 0.4s ease" }}>
            <div style={{ fontSize:10, color:T.gold, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Key Idea</div>
            <div style={{ fontSize:13, color:T.text, lineHeight:1.65 }}>{lesson.explanation}</div>
          </div>
          <button onClick={onComplete} style={{ width:"100%", maxWidth:360, padding:"14px", borderRadius:12, background:`linear-gradient(135deg, ${T.gold}22, ${T.gold}10)`, border:`1px solid ${T.gold}50`, color:T.gold, fontSize:14, fontWeight:800, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8, animation:"fadeUp 0.5s 0.1s both" }}>
            Continue<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke={T.gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </>
      )}
    </div>
  );
}

function AnimatedMovePuzzle({ lesson, onComplete }: any) {
  const [selected, setSelected] = useState<string | null>(null);
  const [pos, setPos] = useState<any>(lesson.position);
  const [phase, setPhase] = useState("idle");
  const [seqStep, setSeqStep] = useState(0);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const sequence = lesson.revealSequence || [];
  useEffect(() => { setSelected(null); setPos(lesson.position); setPhase("idle"); setSeqStep(0); setFeedbackMsg(""); }, [lesson.id]);
  useEffect(() => {
    if (phase !== "sequencing") return;
    if (seqStep >= sequence.length) { setPhase("done"); return; }
    const t = setTimeout(() => setSeqStep(s => s + 1), sequence[seqStep]?.duration || 3000);
    return () => clearTimeout(t);
  }, [phase, seqStep]);
  function isWhite(sq: string) { return pos[sq]?.startsWith("w"); }
  function handleSq(sq: string) {
    if (phase !== "idle") return;
    if (!selected) { if (isWhite(sq)) setSelected(sq); return; }
    if (isWhite(sq)) { setSelected(sq); return; }
    const ok = lesson.correctMoves.some((m: any) => m.from === selected && m.to === sq);
    if (ok) { const np = applyMove(selected, sq, pos); setPos(np); setSelected(null); setTimeout(() => { setPhase("sequencing"); setSeqStep(0); }, 600); }
    else { setFeedbackMsg("Not quite — try again!"); setTimeout(() => { setSelected(null); setFeedbackMsg(""); }, 900); }
  }
  const currentStep = phase === "sequencing" && seqStep < sequence.length ? sequence[seqStep] : null;
  const revealed = phase === "done";
  const hl: any = {};
  if (selected) hl[selected] = "gold";
  if (currentStep) Object.assign(hl, currentStep.highlights);
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:12, alignItems:"center", width:"100%" }}>
      <Chessboard position={pos} squareHighlights={hl} onSquareClick={handleSq} />
      {phase === "idle" && <div style={{ fontSize:12, color:T.textDim, marginTop:4 }}>{selected ? "Now tap the destination square" : "Tap your piece to move"}</div>}
      {feedbackMsg && <div style={{ fontSize:12, color:T.orange, animation:"fadeUp 0.2s ease" }}>{feedbackMsg}</div>}
      {currentStep && (
        <div key={seqStep} style={{ width:"100%", maxWidth:360, padding:"14px 16px", borderRadius:12, background: currentStep.bg, border:`1px solid ${currentStep.color}40`, animation:"fadeUp 0.4s ease", display:"flex", alignItems:"flex-start", gap:12 }}>
          <span style={{ fontSize:26, lineHeight:1 }}>{currentStep.icon}</span>
          <div>
            <div style={{ fontSize:10, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase", marginBottom:5, color:currentStep.color }}>{currentStep.label}</div>
            <div style={{ fontSize:13, color:T.text, lineHeight:1.65 }}>{currentStep.text}</div>
          </div>
        </div>
      )}
      {phase === "sequencing" && (
        <div style={{ display:"flex", gap:6, marginTop:2 }}>
          {sequence.map((s: any, i: number) => <div key={i} style={{ width: i === seqStep ? 18 : 6, height:6, borderRadius:3, background: i < seqStep ? T.green : i === seqStep ? s.color : T.bg4, transition:"all 0.3s ease" }} />)}
        </div>
      )}
      {revealed && (
        <>
          <div style={{ width:"100%", maxWidth:360, background:T.bg2, border:`1px solid ${T.border}`, borderLeft:`3px solid ${T.gold}`, borderRadius:10, padding:"12px 14px", animation:"fadeUp 0.4s ease" }}>
            <div style={{ fontSize:10, color:T.gold, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Key Idea</div>
            <div style={{ fontSize:13, color:T.text, lineHeight:1.65 }}>{lesson.explanation}</div>
          </div>
          <button onClick={onComplete} style={{ width:"100%", maxWidth:360, padding:"14px", borderRadius:12, background:`linear-gradient(135deg, ${T.gold}22, ${T.gold}10)`, border:`1px solid ${T.gold}50`, color:T.gold, fontSize:14, fontWeight:800, cursor:"pointer", letterSpacing:0.5, display:"flex", alignItems:"center", justifyContent:"center", gap:8, animation:"fadeUp 0.5s 0.1s both" }}>
            Continue<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke={T.gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </>
      )}
    </div>
  );
}

function ClickMovePuzzle({ lesson, onComplete }: any) {
  const [selected, setSelected] = useState<string | null>(null);
  const [pos, setPos] = useState<any>(lesson.position);
  const [status, setStatus] = useState("idle");
  const [revealed, setRevealed] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  useEffect(() => { setSelected(null); setPos(lesson.position); setStatus("idle"); setRevealed(false); setFeedbackMsg(""); }, [lesson.id]);
  function handleSq(sq: string) {
    if (revealed || status === "correct") return;
    if (!selected) { if (pos[sq]) setSelected(sq); return; }
    if (pos[sq] && sq !== selected) { setSelected(sq); return; }
    const isCorrect = lesson.correctMoves.some((m: any) => m.from === selected && m.to === sq);
    const isRequired = !lesson.requiredMove || (lesson.requiredMove.from === selected && lesson.requiredMove.to === sq);
    if (isCorrect && isRequired) {
      const np = applyMove(selected, sq, pos); setPos(np); setSelected(null); setStatus("correct");
      setTimeout(() => setRevealed(true), 900);
    } else if (isCorrect && !isRequired) {
      setFeedbackMsg(lesson.notBestHint || "That works, but there's a better move. Try again!");
      const np = applyMove(selected, sq, pos); setPos(np);
      setTimeout(() => { setPos(lesson.position); setSelected(null); setFeedbackMsg(""); }, 1400);
    } else {
      setFeedbackMsg("That's not the right move. Try again!");
      setTimeout(() => { setSelected(null); setFeedbackMsg(""); setStatus("idle"); }, 900);
    }
  }
  const hl: any = { ...(lesson.highlights || {}) };
  if (selected) hl[selected] = "gold";
  if (revealed) { lesson.correctMoves.forEach((m: any) => { hl[m.to] = "green"; }); }
  return (
    <PuzzleShell lesson={lesson} status={status} revealed={revealed} onComplete={onComplete}>
      <Chessboard position={pos} squareHighlights={hl} onSquareClick={handleSq} />
      {feedbackMsg && !revealed && <div style={{ fontSize:12, color:T.orange, marginTop:4, animation:"fadeUp 0.2s ease" }}>{feedbackMsg}</div>}
      {!revealed && status !== "correct" && <div style={{ fontSize:12, color:T.textDim, marginTop:4 }}>{selected ? "Now tap the destination square" : "Tap your piece to move"}</div>}
    </PuzzleShell>
  );
}

function PieceHighlightPuzzle({ lesson, onComplete }: any) {
  const pieceMap = lesson.pieceHighlights || {};
  const pieceSquares = Object.keys(pieceMap);
  const [active, setActive] = useState<string | null>(null);
  const [seen, setSeen] = useState(new Set<string>());
  const [revealed, setRevealed] = useState(false);
  useEffect(() => { setActive(null); setSeen(new Set()); setRevealed(false); }, [lesson.id]);
  const allSeen = pieceSquares.every(sq => seen.has(sq));
  useEffect(() => { if (allSeen && !revealed) { const t = setTimeout(() => setRevealed(true), 800); return () => clearTimeout(t); } }, [allSeen, revealed]);
  function handleSq(sq: string) { if (revealed || !pieceMap[sq]) return; setActive(sq); setSeen(prev => new Set([...prev, sq])); }
  const hl: any = {};
  if (active) { Object.assign(hl, pieceMap[active].squares); pieceSquares.forEach(sq => { if (sq !== active && !seen.has(sq)) hl[sq] = "gold"; }); }
  else { pieceSquares.forEach(sq => { hl[sq] = "gold"; }); }
  const currentInfo = active ? pieceMap[active] : null;
  const unseenCount = pieceSquares.filter(sq => !seen.has(sq)).length;
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:12, alignItems:"center", width:"100%" }}>
      <Chessboard position={lesson.position} squareHighlights={hl} onSquareClick={handleSq} />
      {!revealed && <div style={{ fontSize:12, color:T.textDim, textAlign:"center" }}>{!active ? "Tap a glowing piece to learn about it" : unseenCount > 0 ? `Tap the other piece${unseenCount > 1 ? "s" : ""} too!` : "Great — all pieces explored!"}</div>}
      {currentInfo && !revealed && (
        <div key={active} style={{ width:"100%", maxWidth:360, padding:"14px 16px", borderRadius:12, background:`${currentInfo.color}12`, border:`1px solid ${currentInfo.color}40`, display:"flex", alignItems:"flex-start", gap:12, animation:"fadeUp 0.35s ease" }}>
          <div style={{ width:32, height:32, borderRadius:8, flexShrink:0, background:`${currentInfo.color}25`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>{currentInfo.icon || "♟"}</div>
          <div>
            <div style={{ fontSize:10, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase", marginBottom:4, color:currentInfo.color }}>{currentInfo.label}</div>
            <div style={{ fontSize:13, color:T.text, lineHeight:1.65 }}>{currentInfo.text}</div>
          </div>
        </div>
      )}
      {!revealed && (
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", justifyContent:"center" }}>
          {pieceSquares.map(sq => <div key={sq} style={{ padding:"4px 10px", borderRadius:20, fontSize:11, fontWeight:700, background: seen.has(sq) ? `${pieceMap[sq].color}20` : T.bg3, border:`1px solid ${seen.has(sq) ? pieceMap[sq].color : T.border}50`, color: seen.has(sq) ? pieceMap[sq].color : T.textDim, transition:"all 0.3s ease" }}>{seen.has(sq) ? "✓ " : ""}{pieceMap[sq].label}</div>)}
        </div>
      )}
      {revealed && (
        <>
          <div style={{ width:"100%", maxWidth:360, background:T.bg2, border:`1px solid ${T.border}`, borderLeft:`3px solid ${T.gold}`, borderRadius:10, padding:"12px 14px", animation:"fadeUp 0.4s ease" }}>
            <div style={{ fontSize:10, color:T.gold, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Key Idea</div>
            <div style={{ fontSize:13, color:T.text, lineHeight:1.65 }}>{lesson.explanation}</div>
          </div>
          <button onClick={onComplete} style={{ width:"100%", maxWidth:360, padding:"14px", borderRadius:12, background:`linear-gradient(135deg, ${T.gold}22, ${T.gold}10)`, border:`1px solid ${T.gold}50`, color:T.gold, fontSize:14, fontWeight:800, cursor:"pointer", letterSpacing:0.5, display:"flex", alignItems:"center", justifyContent:"center", gap:8, animation:"fadeUp 0.5s 0.1s both" }}>
            Continue<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke={T.gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </>
      )}
    </div>
  );
}

function ProgressHeader({ lessonIdx }: any) {
  const total = ALL_LESSONS.length;
  const pct = Math.round((lessonIdx / total) * 100);
  return (
    <div style={{ flexShrink:0, marginBottom:16 }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
        <div style={{ display:"flex", gap:6, alignItems:"center", flexWrap:"wrap" }}>
          {SECTIONS.map((s, i) => {
            const sLessons = ALL_LESSONS.filter(l => l.sectionIdx === i);
            const firstIdx = ALL_LESSONS.findIndex(l => l.sectionIdx === i);
            const isDone = lessonIdx > firstIdx + sLessons.length - 1;
            const isActive = lessonIdx >= firstIdx && lessonIdx < firstIdx + sLessons.length;
            return (
              <div key={s.id} style={{ display:"flex", alignItems:"center", gap:4 }}>
                <div style={{ width:7, height:7, borderRadius:"50%", background: isDone ? T.green : isActive ? s.color : T.bg4, border:`1px solid ${isDone ? T.green : isActive ? s.color : T.border}` }}/>
                <span style={{ fontSize:9, color: isActive ? s.color : isDone ? T.green : T.textDim, fontWeight: isActive ? 800 : 500, letterSpacing:0.8, textTransform:"uppercase" }}>{s.label}</span>
              </div>
            );
          })}
        </div>
        <span style={{ fontSize:10, color:T.textDim }}>{lessonIdx}/{total}</span>
      </div>
      <div style={{ height:4, background:T.bg3, borderRadius:99, overflow:"hidden" }}>
        <div style={{ height:"100%", borderRadius:99, background:`linear-gradient(90deg, ${T.teal}, ${T.green})`, width:`${pct}%`, transition:"width 0.4s ease" }}/>
      </div>
    </div>
  );
}

function SectionBanner({ section, onDone }: any) {
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 60); }, []);
  useEffect(() => { const t = setTimeout(onDone, 2400); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.85)", zIndex:100, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", opacity: vis ? 1 : 0, transition:"opacity 0.4s" }}>
      <div style={{ textAlign:"center", opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(20px)", transition:"all 0.5s cubic-bezier(0.22,1,0.36,1) 0.1s" }}>
        <div style={{ fontSize:52, marginBottom:16 }}>{section.icon}</div>
        <div style={{ fontSize:28, fontWeight:800, color:section.color, letterSpacing:-0.5, marginBottom:8 }}>{section.label}</div>
        <div style={{ fontSize:14, color:T.textDim }}>{section.desc}</div>
      </div>
    </div>
  );
}

function CompletionScreen({ score, onRestart }: any) {
  const [vis, setVis] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => { setTimeout(() => setVis(true), 80); const t = setInterval(() => setTick(v => v + 1), 40); return () => clearInterval(t); }, []);
  const pct = Math.round((score / ALL_LESSONS.length) * 100);
  const glow = 0.1 + Math.sin(tick * 0.08) * 0.07;
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", flex:1, gap:20, padding:"20px 0", opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(16px)", transition:"all 0.5s cubic-bezier(0.22,1,0.36,1)" }}>
      <div style={{ position:"relative", width:120, height:120, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ position:"absolute", inset:-12, background:`radial-gradient(circle, rgba(74,222,128,${glow}), transparent 70%)`, borderRadius:"50%" }}/>
        <div style={{ width:80, height:80, borderRadius:"50%", border:`2px solid ${T.green}60`, background:`radial-gradient(circle at 35% 30%, rgba(74,222,128,0.12), ${T.bg2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, animation: vis ? "pop 0.5s cubic-bezier(0.34,1.4,0.64,1) 0.1s both" : "none" }}>🛡️</div>
      </div>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:26, fontWeight:800, color:T.text, letterSpacing:-0.5 }}>Defense Mastered!</div>
        <div style={{ fontSize:12, color:T.textDim, marginTop:6, letterSpacing:1.5, textTransform:"uppercase" }}>Piece Safety — Complete</div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, width:"100%", maxWidth:340 }}>
        {SECTIONS.map((s, i) => (
          <div key={s.id} style={{ background:T.bg2, borderTop:`2px solid ${s.color}`, borderRadius:10, padding:"12px 14px", animation: vis ? `fadeUp 0.4s ease ${0.2 + i * 0.07}s both` : "none" }}>
            <div style={{ fontSize:20, marginBottom:4 }}>{s.icon}</div>
            <div style={{ fontSize:11, fontWeight:700, color:T.text }}>{s.label}</div>
            <div style={{ fontSize:9, color:T.green, marginTop:3, letterSpacing:0.8, textTransform:"uppercase", fontWeight:600 }}>✓ Complete</div>
          </div>
        ))}
      </div>
      <div style={{ width:"100%", maxWidth:340, background:T.bg2, border:`1px solid ${T.green}20`, borderRadius:12, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", animation: vis ? "fadeUp 0.4s ease 0.5s both" : "none" }}>
        <div>
          <div style={{ fontSize:10, color:T.textDim, letterSpacing:1.2, textTransform:"uppercase", marginBottom:4 }}>Puzzles Solved</div>
          <div style={{ fontSize:11, color:T.textDim }}>All 4 concepts covered</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:36, fontWeight:800, color:T.green, lineHeight:1 }}>{pct}%</div>
          <div style={{ fontSize:10, color:T.textDim }}>{score}/{ALL_LESSONS.length}</div>
        </div>
      </div>
      <div style={{ fontSize:12, color:T.textDim, textAlign:"center", maxWidth:260, lineHeight:1.7, animation: vis ? "fadeUp 0.4s ease 0.6s both" : "none" }}>You can spot hanging pieces, defend efficiently, and punish your opponent's mistakes!</div>
      <button onClick={onRestart} style={{ width:"100%", maxWidth:340, padding:"14px", background:`linear-gradient(135deg, ${T.green}22, ${T.green}10)`, border:`1px solid ${T.green}50`, borderRadius:12, color:T.green, fontSize:14, fontWeight:800, cursor:"pointer", animation: vis ? "fadeUp 0.4s ease 0.7s both" : "none", transition:"all 0.15s" }}>Play Again</button>
    </div>
  );
}

export default function DefendEngine() {
  const [lessonIdx, setLessonIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [vis, setVis] = useState(true);
  const [banner, setBanner] = useState<any>(null);
  const done = lessonIdx >= ALL_LESSONS.length;
  const lesson = ALL_LESSONS[lessonIdx];
  const section = lesson ? SECTIONS[lesson.sectionIdx] : null;

  function handleComplete() {
    setScore(s => s + 1);
    const next = lessonIdx + 1;
    const crossing = next < ALL_LESSONS.length && ALL_LESSONS[next].sectionIdx !== lesson.sectionIdx;
    setVis(false);
    setTimeout(() => { setLessonIdx(next); if (crossing && next < ALL_LESSONS.length) setBanner(SECTIONS[ALL_LESSONS[next].sectionIdx]); else setVis(true); }, 220);
  }
  function handleBannerDone() { setBanner(null); setVis(true); }
  function handleRestart() { setLessonIdx(0); setScore(0); setVis(true); }

  function renderLesson(l: any) {
    switch (l.type) {
      case "animated_move":   return <AnimatedMovePuzzle   key={l.id} lesson={l} onComplete={handleComplete} />;
      case "click_move":      return <ClickMovePuzzle      key={l.id} lesson={l} onComplete={handleComplete} />;
      case "piece_highlight": return <PieceHighlightPuzzle key={l.id} lesson={l} onComplete={handleComplete} />;
      case "compare":         return <ComparePuzzle        key={l.id} lesson={l} onComplete={handleComplete} />;
      default:                return <ClickMovePuzzle      key={l.id} lesson={l} onComplete={handleComplete} />;
    }
  }

  return (
    <div style={{ minHeight:"100dvh", background:T.bg, color:T.text, fontFamily:"'Georgia', 'Times New Roman', serif", display:"flex", flexDirection:"column", alignItems:"center", overflowX:"hidden" }}>
      <style>{KEYFRAMES}</style>
      {banner && <SectionBanner section={banner} onDone={handleBannerDone} />}
      <div style={{ width:"100%", maxWidth:680, flex:1, padding:"16px 16px 24px", display:"flex", flexDirection:"column" }}>
        <div style={{ flexShrink:0, marginBottom:12 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
            <div>
              <div style={{ fontSize:18, fontWeight:800, color:T.text, letterSpacing:-0.3, fontFamily:"Georgia, serif" }}>Don't Leave Pieces Undefended</div>
              <div style={{ fontSize:11, color:T.textDim, marginTop:2, letterSpacing:0.8 }}>Opening Principles · {ALL_LESSONS.length} puzzles</div>
            </div>
            <div style={{ fontSize:22 }}>🛡️</div>
          </div>
          {!done && <ProgressHeader lessonIdx={lessonIdx} />}
        </div>
        {done ? <CompletionScreen score={score} onRestart={handleRestart} /> : (
          <div style={{ flex:1, display:"flex", flexDirection:"column", gap:14, opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(8px)", transition:"opacity 0.22s, transform 0.22s" }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
              <span style={{ fontSize:16 }}>{section?.icon}</span>
              <div>
                <div style={{ fontSize:10, color:section?.color, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase" }}>{section?.label}</div>
                <div style={{ fontSize:14, fontWeight:700, color:T.text, marginTop:1 }}>{lesson?.title}</div>
              </div>
            </div>
            <div style={{ background:T.bg2, border:`1px solid ${T.border}`, borderLeft:`3px solid ${section?.color}`, borderRadius:10, padding:"12px 14px", fontSize:13.5, color:T.text, lineHeight:1.65, flexShrink:0 }}>{lesson?.question}</div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:12 }}>{lesson && renderLesson(lesson)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
