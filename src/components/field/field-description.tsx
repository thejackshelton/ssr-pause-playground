import { component$, Slot, useConstant, useContext } from "@qwik.dev/core";
import { fieldContextId } from "./field-root";
import { registerSSRState, invalidateSSRState } from "../ssr-pause";

export const FieldDescription = component$(() => {
  const context = useContext(fieldContextId);

  useConstant(() => {
    const wasAlreadySet = context.isDescription.value;
    context.isDescription.value = true;
    
    // Register this component's existence in SSR registry
    registerSSRState("field-description-exists", true);
    
    // Trigger SSR invalidation if this is the first time setting the value
    if (!wasAlreadySet) {
      invalidateSSRState("Field description component registered");
    }
    
    console.log("Field Description: Setting isDescription to true during", typeof window === "undefined" ? "SSR" : "CSR");
  })

  return (
    <div id="field-description">
      <Slot />
    </div>
  )
})