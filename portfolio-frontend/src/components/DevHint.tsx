// Shows a dashed placeholder in `npm run dev` only, so missing details are easy to spot
// while editing. Production builds render nothing.
const DevHint = ({ children }: { children: string }) =>
    import.meta.env.DEV ? <span className="dev-hint">{children}</span> : null

export default DevHint
