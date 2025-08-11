import { component$, useSignal } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Field } from "~/components/field";

export default component$(() => {
  const isRendered = useSignal(false);

  return (
    <>
      <h1>SSR</h1>
      <p>If anything here is <strong>No</strong>, then it means we have a broken aria reference if the consumer does not provide the component, or some failing conditional logic.</p>

      <br />

      <Field.Root>
        <Field.Label>Label</Field.Label>
        <Field.Input />
        <Field.Description>Description</Field.Description>
      </Field.Root>


      <p>--------------------------------</p>

      <h2>CSR</h2>

      <button style={{ marginBottom: "40px" }} onClick$={() => isRendered.value = true}>Render CSR</button>

      {isRendered.value && (
        <Field.Root>
          <Field.Label>Label</Field.Label>
          <Field.Input />
          <Field.Description>Description</Field.Description>
        </Field.Root>
      )}
    </>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
