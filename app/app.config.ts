export default defineAppConfig({
  ui: {
    colors: {
      primary: 'teal',
      neutral: 'stone'
    },
    button: {
      slots: {
        base: 'rounded-lg font-semibold cursor-pointer transition-all duration-150'
      },
      variants: {
        size: {
          sm: { base: 'px-4 py-2 text-sm gap-2' },
          md: { base: 'px-5 py-2.5 text-sm gap-2' },
          lg: { base: 'px-7 py-3.5 text-base gap-2.5' },
          xl: { base: 'px-8 py-4 text-base gap-2.5' }
        }
      },
      compoundVariants: [
        { color: 'primary', variant: 'solid', class: 'km-btn-primary' },
        { color: 'neutral', variant: 'subtle', class: 'km-btn-secondary text-stone-100' }
      ],
      defaultVariants: { size: 'md' }
    }
  }
})
