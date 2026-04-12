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

const E4E5: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f1:"wB",g1:"wN",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const QH5_POS: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",e1:"wK",f1:"wB",g1:"wN",h1:"wR",
  h5:"wQ",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const QH4_POS: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",e1:"wK",f1:"wB",g1:"wN",h1:"wR",
  h4:"wQ",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const QUEEN_ON_E2: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",e1:"wK",f1:"wB",g1:"wN",h1:"wR",
  e2:"wQ",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c8:"bB",d8:"bQ",e8:"bK",g8:"bN",h8:"bR",
  c6:"bN", c5:"bB", f6:"bN",
};
const GOOD_DEV_W: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",d1:"wQ",e1:"wK",f1:"wB",f3:"wN",h1:"wR",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const QXD4_POS: any = {
  a2:"wP",b2:"wP",c2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",e1:"wK",f3:"wN",c4:"wB",h1:"wR",
  d4:"bP",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c6:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const SCHOLARS_POS: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",e1:"wK",g1:"wN",h1:"wR",
  h5:"wQ", c4:"wB",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const EARLY_Q_COMPARE: any = { ...QH5_POS };
const GOOD_Q_TIMING: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",c3:"wN",c1:"wB",g1:"wK",f1:"wR",f3:"wN",c4:"wB",
  d3:"wQ",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c6:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
};
const Q_CHASED_TWICE: any = {
  a2:"wP",b2:"wP",c2:"wP",d2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
  a1:"wR",b1:"wN",c1:"wB",e1:"wK",f1:"wB",g1:"wN",h1:"wR",
  f3:"wQ",
  a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
  a8:"bR",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",h8:"bR",
  c6:"bN", f6:"bN",
};

const SECTIONS = [
  {
    id: "why", label: "Why Not Early?", icon: "👑", color: T.purple,
    desc: "The queen becomes a target",
    lessons: [
      {
        id: "w1", title: "Queen Attacked, Tempo Lost", type: "animated_move",
        question: "White played Qh5 on move 2. Watch how Black chases it away while developing!",
        position: QH5_POS,
        correctMoves: [{ from:"b8", to:"c6" }],
        highlights: {},
        revealSequence: [
          { label: "Nc6 Attacks the Queen", icon: "♞", text: "Nc6 develops a piece AND attacks the h5 queen simultaneously. White must move the queen — that's a free development move for Black!", color: T.purple, bg: "rgba(167,139,250,0.08)", highlights: { c6:"teal", h5:"red" }, duration: 3200 },
          { label: "Queen Must Retreat", icon: "♛", text: "The queen retreats — maybe to g4, f3, or e2. That's two queen moves so far. Black develops; White rearranges the same piece.", color: T.red, bg: "rgba(239,68,68,0.08)", highlights: { h5:"red", g4:"orange", f3:"orange" }, duration: 3200 },
          { label: "Tempo Lost", icon: "⏱️", text: "After Qh5 and queen retreat, White is a full tempo behind. Black has a new piece out; White has just moved the queen twice. This is why early queen moves are bad.", color: T.gold, bg: "rgba(245,200,66,0.08)", highlights: { c6:"green", h5:"red" }, duration: 3200 },
        ],
        explanation: "Every time the queen is attacked and retreats, the attacker gains a free development move. Qh5 on move 2 can be answered by Nc6, Nf6, or g6 — all developing moves that chase the queen and improve Black's position.",
      },
      {
        id: "w2", title: "Development vs Queen Out", type: "compare",
        question: "After 3 moves each, which position is better developed?",
        options: [
          { label: "Queen Out Early (Qh5)", position: EARLY_Q_COMPARE, isCorrect: false, wrongFeedback: "Only the queen has moved — and it's a target. No minor pieces developed!" },
          { label: "3 Minor Pieces Developed", position: GOOD_DEV_W, isCorrect: true, highlights: { f3:"green" } },
        ],
        explanation: "One position has the queen exposed on h5 with no other pieces developed. The other has Nf3 out with the queen safely on d1. The queen on h5 is a liability; the Nf3 knight is an asset. Development wins.",
      },
      {
        id: "w3", title: "Play Nf3 Not Qh5", type: "click_move",
        question: "After 1.e4 e5, the principled move is Nf3 — not Qh5. Develop the knight!",
        position: E4E5,
        correctMoves: [{ from:"g1", to:"f3" }],
        highlights: { g1:"gold", f3:"green", h5:"red" },
        explanation: "Nf3 attacks e5, controls the center, prepares castling, and can never be chased by a pawn. Qh5 does threaten f7, but Nf6 defends it easily while attacking the queen. Nf3 is better in every way.",
      },
    ],
  },
  {
    id: "punish", label: "Punishing Early Queen", icon: "⚔️", color: T.red,
    desc: "Gain tempo by attacking the queen",
    lessons: [
      {
        id: "p1", title: "Nc6 Attacks the Queen!", type: "click_move",
        question: "White played Qh5. Punish it — develop Nc6 attacking the queen and gaining tempo!",
        position: QH5_POS,
        correctMoves: [{ from:"b8", to:"c6" }],
        highlights: { b8:"gold", c6:"green", h5:"red" },
        explanation: "Nc6 is the perfect response: develops a piece, defends e5, and attacks the h5 queen all at once. White must move the queen again, wasting a second move on a piece that did nothing productive.",
      },
      {
        id: "p2", title: "Nf6 Attacks the Queen!", type: "click_move",
        question: "White played Qh4 on move 2. Develop Nf6 — it attacks the queen AND develops!",
        position: QH4_POS,
        correctMoves: [{ from:"g8", to:"f6" }],
        highlights: { g8:"gold", f6:"green", h4:"red" },
        explanation: "Nf6 attacks h4, develops the kingside knight, and controls the center. White must react to the queen attack instead of developing. This is the textbook response to early queen moves: chase it while you develop.",
      },
      {
        id: "p3", title: "Queen Chased Three Times", type: "animated_move",
        question: "White's queen has been chased 3 times and sits on e2. Watch how development suffers.",
        position: QUEEN_ON_E2,
        correctMoves: [{ from:"c6", to:"d4" }],
        highlights: {},
        revealSequence: [
          { label: "Three Moves Wasted", icon: "♛", text: "White's queen went d1→h5→g4→e2, chased by Nc6, Nf6, and Bg4. Three queen moves — three free development moves given to Black!", color: T.red, bg: "rgba(239,68,68,0.08)", highlights: { e2:"red", h5:"orange", g4:"orange" }, duration: 3200 },
          { label: "Black Is Fully Developed", icon: "♞", text: "Black has Nc6, Bc5, and Nf6 all active — three pieces developed for free, courtesy of chasing the queen. White's pieces are all on their starting squares.", color: T.green, bg: "rgba(74,222,128,0.08)", highlights: { c6:"green", c5:"green", f6:"green", e2:"red" }, duration: 3200 },
          { label: "The Price of Early Queen Play", icon: "⏱️", text: "White's queen spent three moves going nowhere useful. The opponent is three pieces ahead in development. This is the concrete punishment for early queen play.", color: T.gold, bg: "rgba(245,200,66,0.08)", highlights: { b1:"red", c1:"red", f1:"red" }, duration: 3200 },
        ],
        explanation: "Each time the queen is chased, the attacker gets a free development move. Three attacks = three free moves. By the time the queen settles, White's minor pieces are still on the back rank and Black is ready to attack.",
      },
    ],
  },
  {
    id: "except", label: "Valid Exceptions", icon: "🎯", color: T.blue,
    desc: "When early queen moves are justified",
    lessons: [
      {
        id: "e1", title: "Qxd4 — Justified Recapture", type: "click_move",
        question: "Black captured your d4 pawn. Recapture with Qxd4 — it regains material, not just a tempo move!",
        position: QXD4_POS,
        correctMoves: [{ from:"d1", to:"d4" }],
        highlights: { d1:"gold", d4:"green" },
        explanation: "Qxd4 is not an 'early queen move' in the bad sense — it recaptures material that would otherwise be lost. The queen goes to d4 because it wins back the pawn, not to create premature threats. Justified queen moves regain material or exploit immediate tactical opportunities.",
      },
      {
        id: "e2", title: "Defend Against Scholar's Mate", type: "piece_highlight",
        question: "White threatens Qxf7 — Scholar's Mate! Tap g6 and Nf6 to see the defensive options.",
        position: SCHOLARS_POS,
        pieceHighlights: {
          g7: { icon: "♟", color: T.green, label: "g6 — Block the Queen", text: "g6 attacks the h5 queen AND covers f7 with the g6 pawn. The queen must retreat, and f7 is now safe. Simple and strong!", squares: { g7:"gold", g6:"green", h5:"red", f7:"teal" } },
          g8: { icon: "♞", color: T.blue, label: "Nf6 — Develop and Defend", text: "Nf6 defends f7 with the knight AND attacks the h5 queen simultaneously. Develop while defending — the ideal response.", squares: { g8:"gold", f6:"blue", f7:"teal", h5:"red" } },
        },
        highlights: {},
        explanation: "Scholar's Mate (Qh5 + Bc4 threatening Qxf7#) is stopped by Nf6 or g6. Both moves defend f7. This shows that early queen attacks, even threatening checkmate, can be easily refuted by simple development and pawn moves.",
      },
      {
        id: "e3", title: "Early vs Right-Timed Queen", type: "compare",
        question: "Which queen move is justified — the premature one or the well-timed one?",
        options: [
          { label: "Qh5 on Move 2 — Too Early", position: EARLY_Q_COMPARE, isCorrect: false, wrongFeedback: "No minor pieces developed — the queen is a lone ranger and a target." },
          { label: "Qd3 After Full Development", position: GOOD_Q_TIMING, isCorrect: true, highlights: { d3:"green" } },
        ],
        explanation: "The queen on d3 enters after Nf3, Bc4, Nc3, and O-O are all complete. Every piece is active, the king is safe, and the queen now adds power to an already strong position. Timing is everything — the queen shines when it has teammates.",
      },
    ],
  },
  {
    id: "mistakes", label: "Common Mistakes", icon: "⚠️", color: T.orange,
    desc: "Patterns to avoid",
    lessons: [
      {
        id: "m1", title: "Queen Chased, Pieces Stuck", type: "piece_highlight",
        question: "White's queen has moved twice. Tap it and the stuck back-rank pieces to see the damage.",
        position: Q_CHASED_TWICE,
        pieceHighlights: {
          f3: { icon: "♛", color: T.red, label: "Queen on f3 — Moved Twice", text: "The queen went d1→h5→f3 chased by Nc6 and Nf6. Two moves wasted. Notice: the f3 square blocks the knight from developing to f3!", squares: { f3:"red", h5:"orange" } },
          b1: { icon: "♞", color: T.textMid, label: "Knight Stuck on b1", text: "The b1 knight can't develop — the queen on f3 blocks the ideal c3 square and the overall development is disrupted. Pieces need coordination.", squares: { b1:"red", f3:"orange", c3:"orange" } },
          f1: { icon: "♗", color: T.textMid, label: "Bishop Stuck on f1", text: "The f1 bishop can't develop because the queen on f3 doesn't help clear the path. All minor pieces are jammed behind the wandering queen.", squares: { f1:"red" } },
        },
        highlights: {},
        explanation: "Early queen moves don't just waste tempi — they can physically block your own pieces from developing. Here Qf3 sits on the ideal knight square and disrupts the whole development plan. Keep the queen home until pieces are out.",
      },
      {
        id: "m2", title: "Choose Nf3 Not Qh5", type: "click_move",
        question: "After 1.e4 e5, choose the developing move — play Nf3, not Qh5!",
        position: E4E5,
        correctMoves: [{ from:"g1", to:"f3" }],
        highlights: { g1:"gold", f3:"green" },
        explanation: "Nf3 is almost always the right second move. It attacks e5, controls d4, prepares castling, and develops a new piece. Qh5 does none of these things reliably. When unsure, develop a minor piece — you can never go wrong.",
      },
      {
        id: "m3", title: "Timing Is Everything", type: "compare",
        question: "The queen enters at different times in two games. Which timing is correct?",
        options: [
          {
            label: "Qd3 on Move 2 — Too Early",
            position: {
              a2:"wP",b2:"wP",c2:"wP",e4:"wP",f2:"wP",g2:"wP",h2:"wP",
              a1:"wR",b1:"wN",c1:"wB",e1:"wK",f1:"wB",g1:"wN",h1:"wR",
              d3:"wQ",
              a7:"bP",b7:"bP",c7:"bP",d7:"bP",e5:"bP",f7:"bP",g7:"bP",h7:"bP",
              a8:"bR",b8:"bN",c8:"bB",d8:"bQ",e8:"bK",f8:"bB",g8:"bN",h8:"bR",
            },
            isCorrect: false,
            wrongFeedback: "No pieces developed yet — the queen has no teammates to work with.",
          },
          { label: "Qd3 After Full Development", position: GOOD_Q_TIMING, isCorrect: true, highlights: { d3:"green", c3:"green", c4:"green", f3:"green", g1:"green" } },
        ],
        explanation: "The same square — d3 — is bad on move 2 and excellent after full development. The queen's power comes from its pieces working together. Alone, it's just a target. With Nf3, Bc4, Nc3, and O-O supporting it, it's a weapon.",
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
        <div style={{ height:"100%", borderRadius:99, background:`linear-gradient(90deg, ${T.purple}, ${T.orange})`, width:`${pct}%`, transition:"width 0.4s ease" }}/>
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
        <div style={{ position:"absolute", inset:-12, background:`radial-gradient(circle, rgba(167,139,250,${glow}), transparent 70%)`, borderRadius:"50%" }}/>
        <div style={{ width:80, height:80, borderRadius:"50%", border:`2px solid ${T.purple}60`, background:`radial-gradient(circle at 35% 30%, rgba(167,139,250,0.12), ${T.bg2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, animation: vis ? "pop 0.5s cubic-bezier(0.34,1.4,0.64,1) 0.1s both" : "none" }}>♛</div>
      </div>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:26, fontWeight:800, color:T.text, letterSpacing:-0.5 }}>Queen Timing Mastered!</div>
        <div style={{ fontSize:12, color:T.textDim, marginTop:6, letterSpacing:1.5, textTransform:"uppercase" }}>Queen Timing — Complete</div>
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
      <div style={{ width:"100%", maxWidth:340, background:T.bg2, border:`1px solid ${T.purple}20`, borderRadius:12, padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", animation: vis ? "fadeUp 0.4s ease 0.5s both" : "none" }}>
        <div>
          <div style={{ fontSize:10, color:T.textDim, letterSpacing:1.2, textTransform:"uppercase", marginBottom:4 }}>Puzzles Solved</div>
          <div style={{ fontSize:11, color:T.textDim }}>All 4 concepts covered</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:36, fontWeight:800, color:T.purple, lineHeight:1 }}>{pct}%</div>
          <div style={{ fontSize:10, color:T.textDim }}>{score}/{ALL_LESSONS.length}</div>
        </div>
      </div>
      <div style={{ fontSize:12, color:T.textDim, textAlign:"center", maxWidth:260, lineHeight:1.7, animation: vis ? "fadeUp 0.4s ease 0.6s both" : "none" }}>You understand why early queen development fails and how to exploit it!</div>
      <button onClick={onRestart} style={{ width:"100%", maxWidth:340, padding:"14px", background:`linear-gradient(135deg, ${T.purple}22, ${T.purple}10)`, border:`1px solid ${T.purple}50`, borderRadius:12, color:T.purple, fontSize:14, fontWeight:800, cursor:"pointer", animation: vis ? "fadeUp 0.4s ease 0.7s both" : "none", transition:"all 0.15s" }}>Play Again</button>
    </div>
  );
}

export default function EarlyQueenEngine() {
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
              <div style={{ fontSize:18, fontWeight:800, color:T.text, letterSpacing:-0.3, fontFamily:"Georgia, serif" }}>Don't Bring the Queen Out Too Early</div>
              <div style={{ fontSize:11, color:T.textDim, marginTop:2, letterSpacing:0.8 }}>Opening Principles · {ALL_LESSONS.length} puzzles</div>
            </div>
            <div style={{ fontSize:22 }}>♛</div>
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
