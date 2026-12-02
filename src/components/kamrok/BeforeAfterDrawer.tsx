import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeftRight, X } from "lucide-react";
import BeforeAfterCompare from "./BeforeAfterCompare";
import type { CaseData } from "@/data/projects";
import "@/styles/before-after.css";

/**
 * A slide-over panel carrying the before/after comparison. The trigger sits at
 * the top of the project page so the rebuild can be seen without leaving it.
 */
export default function BeforeAfterDrawer({ data }: { data: CaseData }) {
  const comparison = data.beforeAfter;
  if (!comparison) return null;
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" className="before-after-open cinematic-action">
          <ArrowLeftRight size={16} aria-hidden="true" />
          Before &amp; after
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="before-after-overlay" />
        <Dialog.Content className="before-after-panel">
          <div className="before-after-panel__top">
            <div>
              <Dialog.Title>{data.name} — before &amp; after</Dialog.Title>
              <Dialog.Description>
                {comparison.note ??
                  "Drag the handle to move between the original site and the rebuild."}
              </Dialog.Description>
            </div>
            <Dialog.Close className="before-after-panel__close" aria-label="Close before and after">
              <X size={22} />
            </Dialog.Close>
          </div>
          <div className="before-after-panel__body">
            <BeforeAfterCompare
              before={comparison.before}
              after={comparison.after}
            />
            <div className="before-after-panel__facts">
              <div>
                <span>Before</span>
                <p>{comparison.before.caption}</p>
              </div>
              <div>
                <span>After</span>
                <p>{comparison.after.caption}</p>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
