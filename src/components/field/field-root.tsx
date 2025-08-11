import { component$, createContextId, Signal, Slot, useContextProvider, useSignal } from "@qwik.dev/core";
import { SSRPause } from "../ssr-pause";

type FieldContext = {
  isDescription: Signal<boolean>;
  isLabel: Signal<boolean>;
}

export const fieldContextId = createContextId<FieldContext>("field-context");

export const FieldRoot = component$(() => {

  const isDescription = useSignal(false);
  const isLabel = useSignal(false);

  const context: FieldContext = {
    isDescription,
    isLabel,
  }

  useContextProvider(fieldContextId, context);
  
  console.log("Field Root: Rendering during", typeof window === "undefined" ? "SSR" : "CSR");
  
  return (
    <SSRPause debugMode={true}>
      <div>
        <Slot />
      </div>
    </SSRPause>
  );
});