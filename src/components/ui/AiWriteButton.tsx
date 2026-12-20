import { Sparkles } from "lucide-react";

type AiWriteButtonProps = {
  onClick?: () => void;
  disabled?: boolean;
};

/** Small "Write with AI" action that sits next to a textarea label */
export default function AiWriteButton({ onClick, disabled }: AiWriteButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-1.5 rounded-md bg-linear-to-r from-indigo-500/10 via-violet-500/10 to-fuchsia-500/10 px-2.5 py-1 text-xs font-semibold text-violet-700 ring-1 ring-violet-200 transition-all hover:from-indigo-500/20 hover:via-violet-500/20 hover:to-fuchsia-500/20 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:text-violet-300 dark:ring-violet-500/40"
    >
      <Sparkles className="h-3.5 w-3.5" />
      Write with AI
    </button>
  );
}
