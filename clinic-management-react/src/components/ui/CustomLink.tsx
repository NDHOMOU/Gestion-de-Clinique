import { useNavigate } from 'react-router-dom';
import { ReactNode, CSSProperties } from 'react';

interface CustomLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const CustomLink = ({ to, children, className = '', style = {}, ...props }: CustomLinkProps) => {
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(to);
  };

  const combinedStyle: CSSProperties = {
    textDecoration: 'none',
    cursor: 'pointer',
    ...style
  };

  return (
    <span
      onClick={handleClick}
      className={className}
      style={combinedStyle}
      {...props}
    >
      {children}
    </span>
  );
};

export default CustomLink;