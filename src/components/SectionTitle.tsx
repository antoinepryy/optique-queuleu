export default function SectionTitle({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={`heading-2 ${className}`} {...props}>
      {children}
    </h2>
  );
}
