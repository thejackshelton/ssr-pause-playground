import { component$, createContextId, Signal, Slot, useContextProvider, useSignal } from "@qwik.dev/core";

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
  
  return (
    <div>
      <Slot />
    </div>
  );
});