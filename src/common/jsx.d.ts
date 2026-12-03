// Makes this file a module, so the block below augments jsx-dom instead of replacing it.
export {};

declare module 'jsx-dom' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- must match jsx-dom's type parameter to merge
  interface HTMLAttributes<T> {
    inert?: boolean;
    popover?: 'auto' | 'hint' | 'manual';
  }

  namespace JSX {
    interface IntrinsicElements {
      'justify-it-toast': HTMLAttributes<HTMLElement>;
    }
  }
}
