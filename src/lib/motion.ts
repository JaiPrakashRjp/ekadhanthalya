// Motion tokens from the interaction thesis (.bunshin/direction.md). Import these; never inline numbers.
export const ease = {
  ui: [0.25, 1, 0.5, 1] as const, // quart out
  reveal: [0.16, 1, 0.3, 1] as const, // expo out
  exit: [0.5, 0, 0.75, 0] as const, // quart in
};

export const dur = { fast: 0.25, base: 0.4, slow: 0.6 } as const;

export const stagger = 0.06;
