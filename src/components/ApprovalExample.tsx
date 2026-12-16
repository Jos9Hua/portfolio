"use client";

import { useEffect, useRef, useState } from "react";
import type { Content, ExampleState } from "@/content/types";
import styles from "./ApprovalExample.module.css";
import { Stamp } from "./Stamp";

/** A harmless simulation: nothing typed here leaves the browser. */
export function ApprovalExample({ copy }: { copy: Content["home"]["example"] }) {
  const [state, setState] = useState<ExampleState>("prepared");
  const [message, setMessage] = useState(copy.messageValue);
  const stackRef = useRef<HTMLDivElement>(null);
  const used = useRef(false);

  const go = (next: ExampleState) => {
    used.current = true;
    setState(next);
  };
  const reset = () => {
    setMessage(copy.messageValue);
    go("prepared");
  };

  // Buttons are replaced between states, so put focus back where it is useful.
  useEffect(() => {
    if (!used.current) return;
    stackRef.current?.querySelector<HTMLElement>("[data-focus]")?.focus({ preventScroll: true });
  }, [state]);

  return (
    <div className={styles.stack} data-state={state} ref={stackRef}>
      <div className={styles.back} aria-hidden="true" />
      <div className={styles.back} aria-hidden="true" />
      <div className={styles.front} role="group" aria-label={copy.label}>
        <div className={styles.head}>
          <strong>{copy.status[state]}</strong>
          <span className="label">{copy.label}</span>
        </div>
        <div className={styles.line}>
          <span className="label">{copy.to}</span>
          <span>{copy.toValue}</span>
        </div>
        <div className={styles.line}>
          <span className="label">{copy.subject}</span>
          <span>{copy.subjectValue}</span>
        </div>
        <label className={`label ${styles.messageLabel}`} htmlFor="example-message">
          {copy.message}
        </label>
        <textarea
          id="example-message"
          className={styles.message}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          readOnly={state !== "editing"}
          data-focus={state === "editing" ? true : undefined}
        />
        {state === "approved" && (
          <div className={styles.stampSpot}><Stamp>{copy.status.approved}</Stamp></div>
        )}
        <p className={styles.note} role="status">{copy.note[state]}</p>
        <div className={styles.actions}>
          {state === "approved" ? (
            <button key="restart" type="button" className="button button-quiet" onClick={reset} data-focus>
              {copy.restart}
            </button>
          ) : (
            <>
              <button key="approve" type="button" className="button" onClick={() => go("approved")}>
                {copy.approve}
              </button>
              {state === "prepared" ? (
                <button key="edit" type="button" className="button button-quiet" onClick={() => go("editing")} data-focus>
                  {copy.edit}
                </button>
              ) : (
                <button key="cancel" type="button" className="button button-quiet" onClick={reset}>
                  {copy.cancel}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
