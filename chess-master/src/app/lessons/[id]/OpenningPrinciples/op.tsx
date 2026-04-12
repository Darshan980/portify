import dynamic from "next/dynamic";
const ControlTheCentre   = dynamic(() => import("./ControlTheCentre"),   { ssr: false });
const DevelopYourPieces   = dynamic(() => import("./DevelopOtherPeices"),{ ssr: false });
const CastlingSafety   = dynamic(() => import("./Castling"),{ ssr: false });
const  ConnectingRooks   = dynamic(() => import("./ConnectRooks"),{ ssr: false });
const AvoidMovingSamePiece   = dynamic(() => import("./AvoidMoving"),{ ssr: false });
const DefendYourPieces   = dynamic(() => import("./Defend"),{ ssr: false });
const EarlyQueenDanger   = dynamic(() => import("./EarlyQueen"),{ ssr: false });


export default function BasicCheckmatePage({ lessonId }: { lessonId: number }) {
  if (lessonId === 51) return <ControlTheCentre />
    if (lessonId === 52) return <DevelopYourPieces />
    if (lessonId === 53) return <CastlingSafety />
    if(lessonId === 54) return <ConnectingRooks />
    if(lessonId === 55) return <AvoidMovingSamePiece/>
    if(lessonId === 56) return <DefendYourPieces />
    if(lessonId === 57) return <EarlyQueenDanger />


   return null;
}
