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

const W_BEHIND: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f1:"wB",f3:"wN",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",h8:"bR",
  c6:"bN", c5:"bB", f6:"bN",
};
const W_AHEAD: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",c1:"wB",d1:"wQ",e1:"wK",h1:"wR",
  c3:"wN", c4:"wB", f3:"wN",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",h8:"bR",
  f6:"bN",
};
const CHOOSE_NC3: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f1:"wB",f3:"wN",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
  c6:"bN",
};
const KNIGHT_WASTED: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f1:"wB",h1:"wR",
  g5:"wN",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
  c6:"bN",
};
const GOOD_DEV: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",h1:"wR",
  f3:"wN", c4:"wB",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const CHOOSE_BC4: any = { ...KNIGHT_WASTED };
const FRIED_LIVER: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",h1:"wR",
  c4:"wB", g5:"wN",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",h8:"bR",
  c6:"bN", f6:"bN",
};
const KNIGHT_FORCED: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f1:"wB",h1:"wR",
  g5:"wN",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",
  a8:"bR",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",f6:"bN",h8:"bR",
  c6:"bN", h6:"bP",
};
const NG5_TACTICAL: any = { ...FRIED_LIVER };
const EARLY_QUEEN: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",e1:"wK",f1:"wB",g1:"wN",h1:"wR",
  h5:"wQ",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const QUEEN_CHASED: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",e1:"wK",f1:"wB",g1:"wN",h1:"wR",
  e2:"wQ",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c8:"bB",d8:"bQ",e8:"bK",g8:"bN",h8:"bR",
  c6:"bN", c5:"bB", f6:"bN",
};
const TEMPO_GAIN: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",c1:"wB",d1:"wQ",e1:"wK",f1:"wB",g1:"wN",h1:"wR",
  c3:"wN", f3:"wN",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
  h4:"bQ",
};

const SECTIONS = [
  {
    id: "tempo", label: "Understanding Tempo", icon: "⏱️", color: T.gold,
    desc: "Every move has a cost",
    lessons: [
      {
        id: "t1", title: "Two Armies, One Tempo Behind", type: "compare",
        question: "Both sides played 3 moves. Which position shows better development?",
        options: [
          { label: "Only One Piece Out", position: W_BEHIND, isCorrect: false, wrongFeedback: "White moved the same knight twice instead of developing new pieces!" },
          { label: "Three Pieces Developed", position: W_AHEAD, isCorrect: true, highlights: { c3:"green", c4:"green", f3:"green" } },
        ],
        explanation: "Three moves = three pieces developed. Each move should bring out a new piece. Moving the same piece twice in the opening means the opponent gets an extra development move for free.",
      },
      {
        id: "t2", title: "Develop Something New", type: "click_move",
        question: "After 1.e4 e5 2.Nf3, develop a new piece — play Nc3! Don't move the f3 knight again.",
        position: CHOOSE_NC3,
        correctMoves: [{ from:"b1", to:"c3" }],
        highlights: { b1:"gold", c3:"green" },
        explanation: "Every turn is precious. Nc3 brings a new piece into the game and defends e4. Moving Nf3 to g5 or h4 wastes the tempo — your opponent develops while your knight wanders.",
      },
      {
        id: "t3", title: "The Cost of Repetition", type: "animated_move",
        question: "The knight is on g5 — but it started on f3 and wandered. Watch what that costs.",
        position: KNIGHT_WASTED,
        correctMoves: [{ from:"g5", to:"f3" }],
        highlights: {},
        revealSequence: [
          { label: "One Wasted Move", icon: "⏱️", text: "The knight went f3→g5 for no reason. That's one free development move handed to your opponent. They played Nc6 and Bc5 while you moved one piece twice.", color: T.gold, bg: "rgba(245,200,66,0.08)", highlights: { f3:"gold", g5:"red" }, duration: 3200 },
          { label: "Black Is Ahead", icon: "♞", text: "Black has Nc6 + Bc5 developed. White only has Nf3 — effectively one piece. Two free moves gifted to the opponent.", color: T.red, bg: "rgba(239,68,68,0.08)", highlights: { c6:"red", c5:"red", f3:"gold" }, duration: 3200 },
          { label: "The Rule", icon: "📋", text: "Don't move a piece twice in the opening unless you're winning material, avoiding a bigger threat, or making a clear attacking move.", color: T.teal, bg: "rgba(45,212,191,0.08)", highlights: {}, duration: 3200 },
        ],
        explanation: "Moving the same piece twice wastes a tempo — your opponent gets to develop an extra piece while you're rearranging. Guard every move like it costs money.",
      },
    ],
  },
  {
    id: "spot", label: "Spotting Inefficiency", icon: "🔍", color: T.orange,
    desc: "Recognize wasted moves",
    lessons: [
      {
        id: "s1", title: "Knight on the Move Again", type: "piece_highlight",
        question: "Tap the knight that has been moved more than once. See what it cost.",
        position: KNIGHT_WASTED,
        pieceHighlights: {
          g5: { icon: "♞", color: T.red, label: "Wasted Knight on g5", text: "This knight started on g1, moved to f3, then wandered to g5. Two moves spent on one piece. Black developed Nc6 with that free tempo!", squares: { g5:"red", f3:"orange", g1:"orange" } },
        },
        highlights: {},
        explanation: "Ask before every move: has this piece already moved? If yes, is there a concrete tactical reason to move it again? If not, develop something new.",
      },
      {
        id: "s2", title: "Develop Instead of Retreat", type: "click_move",
        question: "The knight on g5 can retreat. But don't! Develop the f1 bishop to c4 instead.",
        position: CHOOSE_BC4,
        correctMoves: [{ from:"f1", to:"c4" }, { from:"f1", to:"e2" }, { from:"f1", to:"b5" }],
        requiredMove: { from:"f1", to:"c4" },
        notBestHint: "Be2 and Bb5 also develop a new piece — that's the right idea! But Bc4 is most active, targeting f7. Try Bc4.",
        highlights: { f1:"gold", c4:"green" },
        explanation: "When a piece is under no immediate threat, prioritize developing a new piece over rearranging an existing one. Bc4 brings the bishop into the game AND clears f1 for castling.",
      },
      {
        id: "s3", title: "Count the Pieces Out", type: "compare",
        question: "After the same number of moves, which side made better use of their time?",
        options: [
          { label: "Knight Bounced Around", position: KNIGHT_WASTED, isCorrect: false, wrongFeedback: "One piece moved twice = only one piece truly developed." },
          { label: "Two New Pieces Developed", position: GOOD_DEV, isCorrect: true, highlights: { f3:"green", c4:"green" } },
        ],
        explanation: "Two moves, two pieces developed — Nf3 and Bc4. Same number of moves, but far more pieces active. Efficient development beats aimless wandering every time.",
      },
    ],
  },
  {
    id: "except", label: "Valid Exceptions", icon: "🎯", color: T.blue,
    desc: "When moving twice is correct",
    lessons: [
      {
        id: "e1", title: "Win Material — Move Twice!", type: "click_move",
        question: "The knight on g5 can capture on f7 — a fork winning the queen and rook! Play Nxf7.",
        position: FRIED_LIVER,
        correctMoves: [{ from:"g5", to:"f7" }],
        highlights: { g5:"gold", f7:"green" },
        explanation: "Nxf7 forks the queen on d8 and the rook on h8. Winning two pieces justifies moving the knight twice! The exception to the rule: moving the same piece twice is fine if it wins material or delivers a decisive attack.",
      },
      {
        id: "e2", title: "Forced Retreat", type: "animated_move",
        question: "Black played h6 attacking the g5 knight. The retreat is forced — move it back to f3.",
        position: KNIGHT_FORCED,
        correctMoves: [{ from:"g5", to:"f3" }],
        highlights: {},
        revealSequence: [
          { label: "Forced, Not Wasted", icon: "📋", text: "h6 attacks the knight — it must move or be captured for free. This retreat isn't wasted: it's the only legal response. Forced moves don't count as tempo losses.", color: T.blue, bg: "rgba(96,165,250,0.08)", highlights: { h6:"red", g5:"orange", f3:"teal" }, duration: 3200 },
          { label: "Learn the Lesson", icon: "💡", text: "This shows WHY Ng5 is often bad: Black can chase it with h6, gaining a free tempo. Ng5 is only good if it creates immediate threats that Black can't ignore.", color: T.gold, bg: "rgba(245,200,66,0.08)", highlights: { g5:"red", f7:"green" }, duration: 3200 },
        ],
        explanation: "A forced retreat is not a wasted move — your opponent made it happen. The lesson: avoid positions where your pieces can be attacked for free. Moving twice voluntarily is bad; moving twice because you must is simply responding to threats.",
      },
      {
        id: "e3", title: "Ng5 with a Clear Threat", type: "piece_highlight",
        question: "Tap the knight on g5 to see its threat. Is this a justified repeated move?",
        position: NG5_TACTICAL,
        pieceHighlights: {
          g5: { icon: "♞", color: T.blue, label: "Ng5 — Threatens f7!", text: "Ng5 attacks f7 — the weakest square near the black king, defended only by the king itself. Combined with Bc4, this is the Fried Liver setup. A repeated move with a concrete threat is always justified!", squares: { g5:"teal", f7:"red", c4:"blue", e6:"blue" } },
        },
        highlights: {},
        explanation: "Ng5 is justified here because it creates an immediate tactical threat on f7. The rule is: don't move pieces twice without reason. This Ng5 has a very good reason — it's threatening Nxf7 with a fork!",
      },
    ],
  },
  {
    id: "traps", label: "Practical Traps", icon: "⚠️", color: T.red,
    desc: "Real-game consequences",
    lessons: [
      {
        id: "p1", title: "Punish the Early Queen", type: "click_move",
        question: "White brought the queen to h5 on move 2. Punish it — develop Nc6 attacking the queen!",
        position: EARLY_QUEEN,
        correctMoves: [{ from:"b8", to:"c6" }],
        highlights: { b8:"gold", c6:"green", h5:"red" },
        explanation: "Nc6 develops a piece AND attacks the h5 queen in one move. White must move the queen again, wasting another tempo. This is how you punish early queen development — gain tempo by attacking it while developing.",
      },
      {
        id: "p2", title: "Queen Chased Three Times", type: "piece_highlight",
        question: "White's queen has moved three times. Tap it to see how much development was lost.",
        position: QUEEN_CHASED,
        pieceHighlights: {
          e2: { icon: "♛", color: T.red, label: "Queen Moved 3 Times", text: "The queen went d1→h5→g4→e2, chased by Nc6, Nf6, and Bg4. Three queen moves = three free development moves for Black. Black now has Nc6, Bc5, Nf6 fully active!", squares: { e2:"red", h5:"orange", g4:"orange" } },
        },
        highlights: {},
        explanation: "Three queen moves handed Black a three-piece development advantage. This is the concrete punishment for moving the queen early: every time it runs, the opponent develops a new piece. Never move the queen into positions where it can be chased.",
      },
      {
        id: "p3", title: "Tempo Race", type: "compare",
        question: "Which side is winning the development race after the same number of moves?",
        options: [
          { label: "Queen Wandered 3 Times", position: QUEEN_CHASED, isCorrect: false, wrongFeedback: "The queen spent three moves going nowhere — Black won every tempo battle." },
          { label: "3 Pieces Developed", position: W_AHEAD, isCorrect: true, highlights: { c3:"green", c4:"green", f3:"green" } },
        ],
        explanation: "Same number of moves, completely different results. Efficient development (three different pieces) dominates aimless queen wandering. Count your pieces out — that number tells you who is winning the opening.",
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
        <div style={{ height:"100%", borderRadius:99, background:`linear-gradient(90deg, ${T.gold}, ${T.orange})`, width:`${pct}%`, transition:"width 0.4s ease" }}/>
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
        <div style={{ position:"absolute", inset:-12, background:`radial-gradient(circle, rgba(245,200,66,${glow}), transparent 70%)`, borderRadius:"50%" }}/>
        <div style={{ width:80, height:80, borderRadius:"50%", border:`2px solid ${T.gold}60`, background:`radial-gradient(circle at 35% 30%, rgba(245,200,66,0.12), ${T.bg2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, animation: vis ? "pop 0.5s cubic-bezier(0.34,1.4,0.64,1) 0.1s both" : "none" }}>⏱️</div>
      </div>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:26, fontWeight:800, color:T.text, letterSpacing:-0.5 }}>Tempo Mastered!</div>
        <div style={{ fontSize:12, color:T.textDim, marginTop:6, letterSpacing:1.5, textTransform:"uppercase" }}>Piece Efficiency — Complete</div>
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
      <div style={{ width:"100%", maxWidth:340, background:T.bg2, border:`1px solid ${T.gold}20`, borderRadius:12, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", animation: vis ? "fadeUp 0.4s ease 0.5s both" : "none" }}>
        <div>
          <div style={{ fontSize:10, color:T.textDim, letterSpacing:1.2, textTransform:"uppercase", marginBottom:4 }}>Puzzles Solved</div>
          <div style={{ fontSize:11, color:T.textDim }}>All 4 concepts covered</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:36, fontWeight:800, color:T.gold, lineHeight:1 }}>{pct}%</div>
          <div style={{ fontSize:10, color:T.textDim }}>{score}/{ALL_LESSONS.length}</div>
        </div>
      </div>
      <div style={{ fontSize:12, color:T.textDim, textAlign:"center", maxWidth:260, lineHeight:1.7, animation: vis ? "fadeUp 0.4s ease 0.6s both" : "none" }}>You understand tempo, recognize wasted moves, and know when exceptions are justified!</div>
      <button onClick={onRestart} style={{ width:"100%", maxWidth:340, padding:"14px", background:`linear-gradient(135deg, ${T.gold}22, ${T.gold}10)`, border:`1px solid ${T.gold}50`, borderRadius:12, color:T.gold, fontSize:14, fontWeight:800, cursor:"pointer", animation: vis ? "fadeUp 0.4s ease 0.7s both" : "none", transition:"all 0.15s" }}>Play Again</button>
    </div>
  );
}

export default function AvoidMovingEngine() {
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
              <div style={{ fontSize:18, fontWeight:800, color:T.text, letterSpacing:-0.3, fontFamily:"Georgia, serif" }}>Avoid Moving the Same Piece Twice</div>
              <div style={{ fontSize:11, color:T.textDim, marginTop:2, letterSpacing:0.8 }}>Opening Principles · {ALL_LESSONS.length} puzzles</div>
            </div>
            <div style={{ fontSize:22 }}>⏱️</div>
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
