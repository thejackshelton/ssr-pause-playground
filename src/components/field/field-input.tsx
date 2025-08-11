import { component$, useContext } from "@qwik.dev/core";
import { fieldContextId } from "./field-root";
import { readSSRState } from "../ssr-pause";

export const FieldInput = component$(() => {
  const context = useContext(fieldContextId);
  
  // During SSR, check the SSR state registry first, fall back to context
  const isSSR = typeof window === "undefined";
  const labelExists = isSSR ? readSSRState("field-label-exists", context.isLabel.value) : context.isLabel.value;
  const descriptionExists = isSSR ? readSSRState("field-description-exists", context.isDescription.value) : context.isDescription.value;

  console.log("Field Input: Reading context during", isSSR ? "SSR" : "CSR", 
    "- isLabel:", labelExists, "- isDescription:", descriptionExists);
  console.log("Field Input: Context values:", "- isLabel:", context.isLabel.value, "- isDescription:", context.isDescription.value);
  
  // Debug: Check the SSR registry directly
  if (isSSR) {
    console.log("Field Input: SSR Registry debug:");
    console.log("  - field-label-exists:", readSSRState("field-label-exists", "NOT_FOUND"));
    console.log("  - field-description-exists:", readSSRState("field-description-exists", "NOT_FOUND"));
  }

  return (
    <>
      <p>Does input know about label? {labelExists ? "Yes" : "No"}</p>
      <input id="field-input" aria-labelledby="field-label" aria-describedby="field-description"/>
      <p>Does input know about description? {descriptionExists ? "Yes" : "No"}</p>
    </>
  )
})