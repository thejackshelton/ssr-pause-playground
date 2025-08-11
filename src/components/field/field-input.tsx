import { component$, useContext } from "@qwik.dev/core";
import { fieldContextId } from "./field-root";

export const FieldInput = component$(() => {
  const context = useContext(fieldContextId);

  return (
    <>
      <p>Does input know about label? {context.isLabel.value ? "Yes" : "No"}</p>
      <input id="field-input" aria-labelledby="field-label" aria-describedby="field-description"/>
      <p>Does input know about description? {context.isDescription.value ? "Yes" : "No"}</p>
    </>
  )
})