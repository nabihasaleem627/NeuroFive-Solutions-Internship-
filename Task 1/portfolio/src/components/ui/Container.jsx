// Centered, max-width content wrapper with consistent responsive padding.
// `as` lets callers render a <section>, <header>, <footer>, etc.
export default function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-container px-5 sm:px-6 lg:px-8 ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
