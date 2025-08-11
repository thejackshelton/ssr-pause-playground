import { component$, Slot, useConstant, useContext } from "@qwik.dev/core";
import { fieldContextId } from "./field-root";

export const FieldLabel = component$(() => {
  const context = useContext(fieldContextId);

  useConstant(() => {
    context.isLabel.value = true;
  })

  return (
    <div id="field-label">
      <Slot />
    </div>
  )
})