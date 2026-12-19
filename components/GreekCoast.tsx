import Image from "next/image";
import { stops } from "../constant/stops";
import styles from "../styles/GreekCoast.module.css";

type Props = {
  active?: number;
  onSelect?: (index: number) => void;
};

export default function GreekCoast({ active, onSelect }: Props) {
  return (
    <div className={styles.coast}>
      <Image
        src="/greek-coast.webp"
        loading={onSelect ? "eager" : "lazy"}
        sizes={onSelect
          ? "(max-width: 900px) 94vw, (max-width: 1400px) 53vw, 710px"
          : "(max-width: 760px) 94vw, (max-width: 1400px) 43vw, 580px"}
        width={1495}
        height={1052}
        alt={onSelect ? "An imagined Greek coast with a river, a stone sphere, and a sunlit cave." : ""}
      />
      <svg viewBox="0 0 1000 600" fill="none" aria-hidden="true">
        <path d="M103 338Q205 150 408 227T888 243" stroke="#fffae6" strokeWidth="6" />
        <path d="M103 338Q205 150 408 227T888 243" stroke="#bc4026" strokeWidth="5" strokeDasharray="1 12" strokeLinecap="round" />
        {stops.map(({ x, y }, index) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            {active === index && <circle r={25} stroke="#fff9e0" strokeWidth={4} fill="#b93919aa" />}
            <circle r={15} fill="#fffae6" stroke="#7b3922" strokeWidth={2} />
            <circle r={9} fill="#ce4622" />
          </g>
        ))}
      </svg>
      {onSelect && stops.map(({ title, x, y }, index) => (
        <button
          key={title}
          type="button"
          aria-pressed={active === index}
          style={{ left: `${x / 10}%`, top: `${y / 6}%` }}
          onClick={() => onSelect(index)}
        >
          <span>{title}</span>
        </button>
      ))}
    </div>
  );
}
