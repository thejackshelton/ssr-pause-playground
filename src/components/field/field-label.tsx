import { component$, Slot, useConstant, useContext } from "@qwik.dev/core";
import { fieldContextId } from "./field-root";
import { registerSSRState, invalidateSSRState } from "../ssr-pause";

export const FieldLabel = component$(() => {
  const context = useContext(fieldContextId);

  useConstant(() => {
    const wasAlreadySet = context.isLabel.value;
    context.isLabel.value = true;
    
    // Register this component's existence in SSR registry
    registerSSRState("field-label-exists", true);
    
    // Trigger SSR invalidation if this is the first time setting the value
    if (!wasAlreadySet) {
      invalidateSSRState("Field label component registered");
    }
    
    console.log("Field Label: Setting isLabel to true during", typeof window === "undefined" ? "SSR" : "CSR");
  })

  return (
    <div id="field-label">
      <Slot />
    </div>
  )
})