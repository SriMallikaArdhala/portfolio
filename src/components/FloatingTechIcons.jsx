import { motion } from "framer-motion";

export function TechLogo({ name, size = 28 }) {
  switch (name) {
    case "java":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8.5 17.5s-1 .6.7.8c2.1.2 3.2.2 5.5-.2 0 0 .6.4 1.5.7-5.3 2.3-12-.1-7.7-1.3Z" fill="#E76F00" />
          <path d="M7.9 14.8s-1.1.8.6 1c2.2.2 4 .2 7-.3 0 0 .4.4 1.1.7-6.3 1.8-13.3.1-8.7-1.4Z" fill="#E76F00" />
          <path d="M13.4 10.6c1.2 1.4-.3 2.7-.3 2.7s3.1-1.6 1.7-3.6c-1.3-1.8-2.3-2.7 3.1-5.8 0 0-8.5 2.1-4.5 6.7Z" fill="#5382A1" />
          <path d="M18.3 19.6s.7.6-.8 1c-2.9.9-12.1 1.1-14.6 0-.9-.4.8-.9 1.3-1 .6-.1.9-.1.9-.1-1-.7-6.6 1.4-2.8 2 10.2 1.7 18.6-.7 16-1.9Z" fill="#5382A1" />
          <path d="M9 12.1s-4.8 1.1-1.7 1.5c1.3.2 3.9.1 6.3-.1 2-.2 4-.5 4-.5s-.7.3-1.2.6c-4.9 1.3-14.4.7-11.7-.6 2.3-1.1 4.3-.9 4.3-.9Z" fill="#E76F00" />
        </svg>
      );
    case "spring":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.5 3.5C15 3.5 9.8 6.4 6.8 11.2 4.5 14.9 5.3 19 8.7 20.4c3.8 1.6 8.5-.4 10.8-4.7 1.8-3.4 2-8.2 1-12.2Z" fill="#6DB33F" />
          <path d="M7.5 19.5c2.8-3.2 6.2-5.9 10.2-7.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#00D8FF" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#00D8FF" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#00D8FF" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#00D8FF" strokeWidth="1.4" />
        </svg>
      );
    case "html":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12Z" fill="#EF652A" />
          <path d="M7.5 8h9l-.3 2.5H9.8l.2 2.2h6l-.5 4.8-3.5 1-3.5-1-.2-2.3h2.2l.1 1 1.4.4 1.4-.4.2-1.8H7.9L7.5 8Z" fill="#FFFFFF" />
        </svg>
      );
    case "css":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12Z" fill="#33A9DC" />
          <path d="M7.6 8h8.8l-.2 2.3H10l.2 2h5.8l-.5 5-3.5 1-3.5-1-.2-2.2h2.2l.1.9 1.4.4 1.4-.4.2-1.7H8.1L7.6 8Z" fill="#FFFFFF" />
        </svg>
      );
    case "js":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
          <path d="M11 16.8c0 1.4-.8 2.2-2.1 2.2-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.4.6.8.6.4 0 .6-.2.6-.9v-4.6H11v4.6Zm6.6-.2c0 1.5-1.1 2.4-2.7 2.4-1.3 0-2.2-.6-2.7-1.5l1.2-.8c.3.5.7.9 1.5.9.7 0 1.1-.3 1.1-.8 0-.6-.5-.8-1.4-1.2l-.5-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.2.9-2.1 2.3-2.1 1 0 1.8.4 2.3 1.2l-1.2.8c-.3-.4-.6-.6-1.1-.6-.5 0-.8.3-.8.7 0 .5.3.7 1.2 1.1l.5.2c1.3.6 2.1 1.2 2.1 2.4Z" fill="#1E242B" />
        </svg>
      );
    case "mysql":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" fill="#00758F" />
          <path d="M4.5 6.5v5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-5" stroke="#00758F" strokeWidth="1.6" />
          <path d="M4.5 11.5v5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-5" stroke="#F29111" strokeWidth="1.6" />
        </svg>
      );
    case "aws":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6.5 15.5c3.5 2.4 8 2.5 11.5.2" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
          <path d="M16.4 14.5l2 1-.6 2.1" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 12.5h10a3 3 0 0 0 .3-6A4.5 4.5 0 0 0 8.5 7.5 2.8 2.8 0 0 0 7 12.5Z" fill="#232F3E" stroke="#FF9900" strokeWidth="1.3" />
        </svg>
      );
    case "docker":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 13.5h15.5c1.5 0 2.5-1 2.8-2.2-.8-.5-1.9-.5-2.5 0-.2-1-.9-1.8-1.8-2.1-.5.9-.5 2 0 2.8H3v1.5Zm2-2.5h2.4V8.6H5V11Zm3 0h2.4V8.6H8V11Zm3 0h2.4V8.6H11V11Zm-3-3h2.4V5.6H8V8Zm3 0h2.4V5.6H11V8Z" fill="#2496ED" />
          <path d="M3 13.5c0 3.6 3 6 7.5 6 4.7 0 8-2.3 9-6H3Z" fill="#2496ED" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="2.2" fill="#F05032" />
          <circle cx="17" cy="17" r="2.2" fill="#F05032" />
          <circle cx="17" cy="7" r="2.2" fill="#F05032" />
          <path d="M7 9.2V17h7.8M17 9.2V15" stroke="#F05032" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

const floatingNodes = [
  { name: "java", top: "14%", left: "4%", size: 36, dur: 6.2 },
  { name: "spring", top: "16%", left: "58%", size: 34, dur: 7.1 },
  { name: "react", top: "28%", left: "89%", size: 38, dur: 6.8 },
  { name: "html", top: "44%", left: "12%", size: 34, dur: 7.5 },
  { name: "css", top: "48%", left: "72%", size: 34, dur: 6.5 },
  { name: "js", top: "62%", left: "38%", size: 32, dur: 7.0 },
  { name: "mysql", top: "68%", left: "90%", size: 36, dur: 6.4 },
  { name: "aws", top: "78%", left: "16%", size: 38, dur: 7.8 },
  { name: "docker", top: "86%", left: "64%", size: 36, dur: 6.9 },
  { name: "git", top: "84%", left: "3%", size: 34, dur: 7.3 },
];

export default function FloatingTechIcons() {
  return (
    <div className="floating-tech-layer" aria-hidden="true">
      {floatingNodes.map((node, idx) => (
        <motion.div
          key={node.name}
          className="floating-tech-badge"
          style={{ top: node.top, left: node.left }}
          animate={{ y: [0, -12, 0], rotate: [0, idx % 2 === 0 ? 5 : -5, 0] }}
          transition={{
            duration: node.dur,
            repeat: Infinity,
            ease: "easeInOut",
            delay: idx * 0.35,
          }}
        >
          <TechLogo name={node.name} size={node.size} />
        </motion.div>
      ))}
    </div>
  );
}
