import { component$, Slot, useConstant, useContext } from "@qwik.dev/core";
import { fieldContextId } from "./field-root";

export const FieldDescription = component$(() => {
  const context = useContext(fieldContextId);

 
  useConstant(() => {
    context.isDescription.value = true;
  })

  return (
    <div id="field-description">
      <Slot />
    </div>
  )
})