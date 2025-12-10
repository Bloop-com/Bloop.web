export const stateLayer = `
  relative overflow-hidden
  after:absolute after:inset-0 after:pointer-events-none
  after:bg-current after:opacity-0
  transition-all duration-short2 ease-emphasized

  hover:after:opacity-[0.08]
  active:after:opacity-[0.12]
  focus-visible:after:opacity-[0.12]
`;
