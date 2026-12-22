import s from "./loopDog.module.css";

export type Mood = "run" | "sit" | "happy";

const Leg = ({ d, far, className }: { d: string; far?: boolean; className?: string }) => (
  <g className={className}>
    <path d={d} stroke="#14100C" strokeWidth="19" />
    <path d={d} stroke={far ? "#E08A0C" : "#FFC629"} strokeWidth="11" />
  </g>
);

/** The Dog on Loop, whole. Set `data-mood` on any ancestor (or pass `mood`) to change what he is doing. */
export default function LoopDog({ mood, className = "" }: { mood?: Mood; className?: string }) {
  return (
    <span className={`${s.dog} ${className}`} data-mood={mood} aria-hidden="true">
      <svg viewBox="0 0 200 150" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g className={s.stand}>
          <Leg far className={s.b} d="M64 104V138" />
          <Leg far className={s.a} d="M122 102V138" />
          <Leg className={s.tail} d="M42 80C24 78 14 64 18 46" />
          <path d="M36 88C34 66 58 62 86 64L128 56C150 64 148 102 130 110C102 117 72 117 52 113C40 110 37 100 36 88Z" fill="#FFC629" stroke="#14100C" strokeWidth="5" />
          <path d="M44 100C62 112 112 112 138 96C134 106 130 108 126 109C102 114 74 114 54 110C49 108 46 105 44 100Z" fill="#E8940F" />
          <Leg className={s.a} d="M52 104V139" />
          <Leg className={s.b} d="M110 104V139" />
        </g>
        <g className={s.seat}>
          <Leg className={s.tail} d="M50 126C32 128 18 118 18 100" />
          <path d="M52 140C36 124 48 98 74 86C92 78 104 66 118 56C146 64 142 112 136 140Z" fill="#FFC629" stroke="#14100C" strokeWidth="5" />
          <path d="M96 138C104 122 104 108 94 96C120 104 122 122 118 138Z" fill="#E8940F" />
          <Leg d="M124 100V139H132" />
          <path d="M52 139C44 118 64 104 80 112C94 120 92 134 88 139H100" fill="#FFC629" stroke="#14100C" strokeWidth="5" />
        </g>
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.head} src="/dog/loop-head.svg" alt="" width={452} height={340} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={`${s.head} ${s.glad}`} src="/dog/loop-head-happy.svg" alt="" width={452} height={340} />
    </span>
  );
}
