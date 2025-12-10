export const buttonColorVariants = {
  filled: `
    bg-primary
    text-on-primary
  `,
  tonal: `
    bg-secondary-container
    text-on-secondary-container
  `,
  outlined: `
    bg-transparent
    border border-outline
    text-primary
  `,
  text: `
    bg-transparent
    text-primary
  `,
  elevated: `
    bg-surface-container-low
    text-primary
  `
} as const;

export const elevationVariants = {
  filled: `
    shadow-none
    hover:shadow-e1
    active:shadow-none
  `,
  tonal: `
    shadow-none
    hover:shadow-e1
    active:shadow-none
  `,
  outlined: "shadow-none",
  text: "shadow-none",
  elevated: `
    shadow-e1
    hover:shadow-e2
    active:shadow-e1
  `
} as const;