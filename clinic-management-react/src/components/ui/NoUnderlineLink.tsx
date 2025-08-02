import { Link, LinkProps } from 'react-router-dom';
import { ReactNode } from 'react';

interface NoUnderlineLinkProps extends LinkProps {
  children: ReactNode;
  className?: string;
}

const NoUnderlineLink = ({ children, className = '', ...props }: NoUnderlineLinkProps) => {
  const combinedClassName = `${className} no-underline`.trim();
  
  return (
    <Link
      {...props}
      className={combinedClassName}
      style={{
        textDecoration: 'none !important',
        textDecorationLine: 'none !important',
        textDecorationStyle: 'none !important',
        textDecorationColor: 'transparent !important',
        textDecorationThickness: '0px !important',
        textUnderlineOffset: '0px !important',
        borderBottom: 'none !important',
        boxShadow: 'none !important'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.textDecoration = 'none';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.textDecoration = 'none';
      }}
    >
      {children}
    </Link>
  );
};

export default NoUnderlineLink;