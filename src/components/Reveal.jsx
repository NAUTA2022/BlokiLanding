import useReveal from '../hooks/useReveal.js';

export default function Reveal({ as: Tag = 'div', className = '', style = {}, children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        filter: visible ? 'blur(0)' : 'blur(4px)',
        transition: 'opacity .6s ease, transform .6s ease, filter .6s ease',
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
