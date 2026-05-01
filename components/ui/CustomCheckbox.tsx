"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomCheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  className?: string;
}

export default function CustomCheckbox({ checked, onChange, label, className }: CustomCheckboxProps) {
  return (
    <label className={cn("flex items-center gap-3 cursor-pointer group select-none", className)}>
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <motion.div
          animate={{
            backgroundColor: checked ? "var(--accent)" : "transparent",
            borderColor: checked ? "var(--accent)" : "var(--border)",
          }}
          transition={{ duration: 0.2 }}
          className={cn(
            "w-5 h-5 border flex items-center justify-center transition-colors group-hover:border-accent",
            checked ? "shadow-lg shadow-accent/20" : ""
          )}
        >
          {checked && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              <Check size={14} className="text-background stroke-[3]" />
            </motion.div>
          )}
        </motion.div>
      </div>
      <span className={cn(
        "text-sm transition-colors",
        checked ? "text-foreground font-medium" : "text-muted group-hover:text-foreground"
      )}>
        {label}
      </span>
    </label>
  );
}
