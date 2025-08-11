import { 
  component$, 
  Slot,
  type Component
} from "@qwik.dev/core";

// Global registry for synchronous state tracking during SSR
const SSR_STATE_REGISTRY = new Map<string, any>();

// Helper function to register state changes during SSR
export function registerSSRState(key: string, value: any) {
  if (typeof window === "undefined") {
    SSR_STATE_REGISTRY.set(key, value);
  }
}

// Helper function to read SSR state
export function readSSRState(key: string, defaultValue: any = false) {
  if (typeof window === "undefined") {
    return SSR_STATE_REGISTRY.has(key) ? SSR_STATE_REGISTRY.get(key) : defaultValue;
  }
  return defaultValue;
}

// Helper function to clear SSR state (for cleanup)
export function clearSSRState() {
  if (typeof window === "undefined") {
    SSR_STATE_REGISTRY.clear();
  }
}

// Helper function to trigger SSR state invalidation (kept for compatibility)
export function invalidateSSRState(reason: string = "Child component modified shared state") {
  if (typeof window === "undefined") {
    console.log(`SSR State Change: ${reason}`);
  }
}

export interface SSRPauseProps {
  maxRetries?: number;
  debugMode?: boolean;
}

/**
 * SSRPause component - Simplified approach using global SSR state registry
 * This component serves as a marker/boundary for SSR state tracking
 */
export const SSRPause: Component<SSRPauseProps> = component$((props) => {
  const { debugMode = false } = props;
  const isSSR = typeof window === "undefined";
  
  if (debugMode && isSSR) {
    console.log("SSRPause: Active - child components will use SSR state registry");
  }

  return (
    <div data-ssr-pause>
      <Slot />
    </div>
  );
});

/**
 * Hook for child components to register with SSRPause (simplified)
 */
export const useSSRInvalidation = () => {
  // Return a no-op function since we're using the global registry approach
  return () => {};
};
