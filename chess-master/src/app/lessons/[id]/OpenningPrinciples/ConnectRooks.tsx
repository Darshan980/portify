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

const ROOKS_CONNECTED: any = {
  a2:"wP",b2:"wP",c2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",c3:"wN",c4:"wB",e2:"wQ",f3:"wN",g1:"wK",f1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const ROOKS_NOT_CONNECTED: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const C1_BLOCKS: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",c1:"wB",c3:"wN",f3:"wN",g1:"wK",f1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const QUEEN_ON_D1: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",c3:"wN",d1:"wQ",f3:"wN",g1:"wK",f1:"wR",c4:"wB",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const FOR_QE2: any = { ...QUEEN_ON_D1 };
const CHOOSE_NC3: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const W_OO_READY: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const FOR_RAD1: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",c3:"wN",e2:"wQ",f3:"wN",g1:"wK",f1:"wR",c4:"wB",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",         f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const DEVELOP_BISHOP: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f1:"wB",f3:"wN",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};

const SECTIONS = [
  {
    id: "understand", label: "What Are Connected Rooks?", icon: "🔗", color: T.teal,
    desc: "Recognizing rook connection",
    lessons: [
      {
        id: "u1", title: "Spot the Connected Rooks", type: "compare",
        question: "One position has connected rooks — no pieces between them on rank 1. Which one?",
        options: [
          { label: "Position A", position: ROOKS_NOT_CONNECTED, isCorrect: false, wrongFeedback: "Look at rank 1 — pieces still sit between the rooks!" },
          { label: "Position B", position: ROOKS_CONNECTED, isCorrect: true, highlights: { a1:"teal", f1:"teal" } },
        ],
        explanation: "Connected rooks have a clear rank between them — no pieces in the way. In Position B, Ra1 and Rf1 can 'see' each other. That's the goal of full development.",
      },
      {
        id: "u2", title: "What's Blocking the Connection?", type: "piece_highlight",
        question: "Tap the piece preventing the rooks from connecting on rank 1.",
        position: C1_BLOCKS,
        pieceHighlights: {
          c1: { icon: "♗", color: T.red, label: "Bishop on c1", text: "This bishop was never developed! It sits between Ra1 and Rf1 on rank 1, blocking their connection. Develop it first.", squares: { c1:"red", a1:"orange", f1:"orange" } },
          a1: { icon: "♖", color: T.textMid, label: "Rook on a1", text: "The a1 rook can't see the f1 rook — the c1 bishop blocks the line. All minor pieces must leave rank 1 to connect rooks.", squares: { a1:"teal", c1:"red", f1:"orange" } },
        },
        highlights: {},
        explanation: "Every piece on rank 1 (except the rooks themselves) blocks the connection. Here the c1 bishop was forgotten — it must be developed to clear the path.",
      },
      {
        id: "u3", title: "Before and After Development", type: "compare",
        question: "Which position shows fully connected rooks — ready for the middlegame?",
        options: [
          { label: "Still Developing", position: ROOKS_NOT_CONNECTED, isCorrect: false, wrongFeedback: "Minor pieces still on rank 1 — rooks can't see each other yet." },
          { label: "Rooks Connected", position: ROOKS_CONNECTED, isCorrect: true, highlights: { a1:"teal", f1:"teal" } },
        ],
        explanation: "Full development means every minor piece is off rank 1 and the king is castled. Only then can the rooks connect and support each other across the board.",
      },
    ],
  },
  {
    id: "how", label: "How to Connect", icon: "⚡", color: T.blue,
    desc: "The final steps to connection",
    lessons: [
      {
        id: "h1", title: "The Final Developing Move", type: "click_move",
        question: "Nf3, Bc4, Nc3 are all out and you've castled. The queen on d1 is the last blocker — move it to e2!",
        position: FOR_QE2,
        correctMoves: [{ from:"d1", to:"e2" }],
        highlights: { d1:"gold", e2:"green" },
        explanation: "Moving the queen off d1 is often the final step to connecting rooks. Qe2 is a natural square — it defends e4, eyes the kingside, and clears d1 so Ra1 and Rf1 finally see each other.",
      },
      {
        id: "h2", title: "Develop, Don't Push Pawns", type: "click_move",
        question: "After 1.e4 e5 2.Nf3 3.Bc4, develop the b1 knight to c3 — don't waste a move pushing the a-pawn!",
        position: CHOOSE_NC3,
        correctMoves: [{ from:"b1", to:"c3" }],
        highlights: { b1:"gold", c3:"green" },
        explanation: "Every pawn move instead of a piece development delays rook connection by one move. Nc3 develops, defends e4, and clears b1. The a3 pawn push helps nobody.",
      },
      {
        id: "h3", title: "Castle to Activate a Rook", type: "animated_move",
        question: "Pieces are developed — castle kingside to bring the h1 rook toward connection!",
        position: W_OO_READY,
        correctMoves: [{ from:"e1", to:"g1" }],
        highlights: {},
        revealSequence: [
          { label: "Rook Jumps to f1", icon: "♖", text: "The h1 rook instantly moves to f1 — one of the most active central squares. Castling is a free rook development!", color: T.blue, bg: "rgba(96,165,250,0.08)", highlights: { f1:"teal", h1:"gold", g1:"blue" }, duration: 3200 },
          { label: "One Piece Away", icon: "🔗", text: "Now just develop Nc3 and move the queen — Ra1 and Rf1 will be connected. You're one step from completing development.", color: T.teal, bg: "rgba(45,212,191,0.08)", highlights: { a1:"teal", f1:"teal", d1:"red" }, duration: 3200 },
          { label: "Plan the Connection", icon: "👑", text: "After castling, the plan is clear: develop the last piece and move the queen. Rooks connect, middlegame begins.", color: T.gold, bg: "rgba(245,200,66,0.08)", highlights: { a1:"gold", f1:"gold" }, duration: 3200 },
        ],
        explanation: "Castling is simultaneously a king safety move AND a rook activation. The h1 rook teleports to f1 for free — that's why castling is so efficient in the opening.",
      },
    ],
  },
  {
    id: "why", label: "Why It Matters", icon: "👑", color: T.purple,
    desc: "The power of rook coordination",
    lessons: [
      {
        id: "w1", title: "Rook Controls the Open File", type: "piece_highlight",
        question: "Tap the connected rooks to see how they dominate open files.",
        position: ROOKS_CONNECTED,
        pieceHighlights: {
          a1: { icon: "♖", color: T.purple, label: "Rook on a1", text: "The a1 rook controls the a-file all the way to a8. It can invade on a7 threatening the enemy pawn shelter!", squares: { a1:"teal", a2:"purple", a3:"purple", a4:"purple", a5:"purple", a6:"purple", a7:"red", a8:"red" } },
          f1: { icon: "♖", color: T.blue, label: "Rook on f1", text: "The f1 rook eyes the f-file — pressure on f7, the weakest square near the enemy king. Central rooks are powerful!", squares: { f1:"teal", f3:"blue", f4:"blue", f5:"blue", f6:"blue", f7:"red" } },
        },
        highlights: {},
        explanation: "Connected rooks don't just sit — they control entire files. Each rook supports the other and both pressure the opponent's position simultaneously. This is the foundation of rook activity in the middlegame.",
      },
      {
        id: "w2", title: "Active vs Passive Rooks", type: "compare",
        question: "Which side has better rook activity?",
        options: [
          { label: "Passive — Rooks Stuck", position: ROOKS_NOT_CONNECTED, isCorrect: false, wrongFeedback: "These rooks can't help each other — pieces block their view." },
          { label: "Active — Rooks Connected", position: ROOKS_CONNECTED, isCorrect: true, highlights: { a1:"green", f1:"green" } },
        ],
        explanation: "Connected rooks control files, protect each other, and double in seconds. Passive rooks behind pieces are spectators. The difference in activity decides many endgames.",
      },
      {
        id: "w3", title: "Double the Rooks!", type: "click_move",
        question: "Your rooks are connected. Double them on the d-file — play Ra1 to d1!",
        position: FOR_RAD1,
        correctMoves: [{ from:"a1", to:"d1" }],
        highlights: { d1:"green", a1:"gold" },
        explanation: "Doubled rooks on an open file are one of the most powerful formations in chess. With both rooks on d1, White controls the entire d-file and can invade on d7 or d8 with devastating effect.",
      },
    ],
  },
  {
    id: "mistakes", label: "Mistakes That Delay", icon: "⚠️", color: T.red,
    desc: "Common errors that block connection",
    lessons: [
      {
        id: "m1", title: "Queen Left on the Back Rank", type: "piece_highlight",
        question: "Tap the queen blocking rook connection, then tap the rooks to see the problem.",
        position: QUEEN_ON_D1,
        pieceHighlights: {
          d1: { icon: "♛", color: T.red, label: "Queen Blocks d1", text: "The queen on d1 sits between the rooks. Even after castling, if the queen doesn't move, the rooks cannot connect. Move her to e2, d3, or c2!", squares: { d1:"red", a1:"orange", f1:"orange" } },
          a1: { icon: "♖", color: T.textMid, label: "Rook Waiting on a1", text: "This rook can't reach f1 — the queen is in the way. The queen must vacate rank 1 before rooks connect.", squares: { a1:"teal", d1:"red", f1:"gold" } },
        },
        highlights: {},
        explanation: "After castling, the queen is usually the last piece blocking rook connection. Moving the queen to a good central square (Qe2, Qd3, Qc2) simultaneously improves the queen AND connects the rooks.",
      },
      {
        id: "m2", title: "Pawn Push Wastes a Move", type: "click_move",
        question: "The bishop on f1 is blocking the path. Develop it to c4 — don't push the h-pawn!",
        position: DEVELOP_BISHOP,
        correctMoves: [{ from:"f1", to:"c4" }, { from:"f1", to:"e2" }, { from:"f1", to:"b5" }],
        requiredMove: { from:"f1", to:"c4" },
        notBestHint: "Be2 and Bb5 also develop, but Bc4 is most active — it targets f7! The key: develop a piece, don't push the h-pawn.",
        highlights: { f1:"red", c4:"green" },
        explanation: "Every pawn move in the opening delays rook connection. h3 helps nobody right now. Bc4 develops the bishop, attacks f7, and clears f1 — three benefits for the price of one move.",
      },
      {
        id: "m3", title: "Minor Piece Left Behind", type: "piece_highlight",
        question: "Tap the undeveloped bishop blocking rook connection.",
        position: C1_BLOCKS,
        pieceHighlights: {
          c1: { icon: "♗", color: T.red, label: "Forgotten Bishop", text: "This bishop never moved! It's a 'sleeping' piece — blocking the rooks AND contributing nothing to the position. Develop it immediately.", squares: { c1:"red", a1:"orange", f1:"orange", d2:"red", e3:"red", f4:"red" } },
          f1: { icon: "♖", color: T.textMid, label: "Rook on f1", text: "The f1 rook is castled and active — but it can't connect with the a1 rook while the c1 bishop stays home.", squares: { f1:"teal", c1:"red" } },
        },
        highlights: {},
        explanation: "Forgetting to develop a minor piece is one of the most common beginner mistakes. Every undeveloped piece blocks the rooks AND reduces your fighting power. Complete your development before entering the middlegame.",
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
          Continue
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke={T.gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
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
        <div style={{ height:"100%", borderRadius:99, background:`linear-gradient(90deg, ${T.teal}, ${T.gold})`, width:`${pct}%`, transition:"width 0.4s ease" }}/>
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
        <div style={{ position:"absolute", inset:-12, background:`radial-gradient(circle, rgba(45,212,191,${glow}), transparent 70%)`, borderRadius:"50%" }}/>
        <div style={{ width:80, height:80, borderRadius:"50%", border:`2px solid ${T.teal}60`, background:`radial-gradient(circle at 35% 30%, rgba(45,212,191,0.12), ${T.bg2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, animation: vis ? "pop 0.5s cubic-bezier(0.34,1.4,0.64,1) 0.1s both" : "none" }}>🔗</div>
      </div>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:26, fontWeight:800, color:T.text, letterSpacing:-0.5 }}>Rooks Connected!</div>
        <div style={{ fontSize:12, color:T.textDim, marginTop:6, letterSpacing:1.5, textTransform:"uppercase" }}>Connected Rooks — Complete</div>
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
      <div style={{ width:"100%", maxWidth:340, background:T.bg2, border:`1px solid ${T.teal}20`, borderRadius:12, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", animation: vis ? "fadeUp 0.4s ease 0.5s both" : "none" }}>
        <div>
          <div style={{ fontSize:10, color:T.textDim, letterSpacing:1.2, textTransform:"uppercase", marginBottom:4 }}>Puzzles Solved</div>
          <div style={{ fontSize:11, color:T.textDim }}>All 4 concepts covered</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:36, fontWeight:800, color:T.teal, lineHeight:1 }}>{pct}%</div>
          <div style={{ fontSize:10, color:T.textDim }}>{score}/{ALL_LESSONS.length}</div>
        </div>
      </div>
      <div style={{ fontSize:12, color:T.textDim, textAlign:"center", maxWidth:260, lineHeight:1.7, animation: vis ? "fadeUp 0.4s ease 0.6s both" : "none" }}>You know how to connect rooks, why it matters, and what delays it!</div>
      <button onClick={onRestart} style={{ width:"100%", maxWidth:340, padding:"14px", background:`linear-gradient(135deg, ${T.teal}22, ${T.teal}10)`, border:`1px solid ${T.teal}50`, borderRadius:12, color:T.teal, fontSize:14, fontWeight:800, cursor:"pointer", animation: vis ? "fadeUp 0.4s ease 0.7s both" : "none", transition:"all 0.15s" }}>Play Again</button>
    </div>
  );
}

export default function ConnectRooksEngine() {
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
              <div style={{ fontSize:18, fontWeight:800, color:T.text, letterSpacing:-0.3, fontFamily:"Georgia, serif" }}>Connect Your Rooks</div>
              <div style={{ fontSize:11, color:T.textDim, marginTop:2, letterSpacing:0.8 }}>Opening Principles · {ALL_LESSONS.length} puzzles</div>
            </div>
            <div style={{ fontSize:22 }}>🔗</div>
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
