"use client";

import { useEffect } from "react";
import { CloseIcon } from "./Icons";

interface NeftPaymentModalProps {
  open: boolean;
  onClose: () => void;
}

const NEFT_ROWS = [
  ["Account Holder", "RAAONLINE MEDINFO PRIVATE LIMITED"],
  ["Current Account Number", "921020013398806"],
  ["Branch", "Chennai Main"],
  ["IFSC Code", "UTIB0000006"],
  ["SWIFT Code", "AXISINBB006"],
  ["PAN", "AATFR6046E"],
] as const;

export function NeftPaymentModal({ open, onClose }: NeftPaymentModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="neft-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[600px] rounded-lg bg-white p-6 text-[#18191f] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 id="neft-modal-title" className="text-center text-2xl font-semibold text-[#002b3e]">
            Payment via NEFT
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <tbody>
              {NEFT_ROWS.map(([label, value], index) => (
                <tr key={label} className={index % 2 === 0 ? "bg-slate-100/80" : "bg-white"}>
                  <td className="px-4 py-3 font-medium text-slate-700">{label}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
