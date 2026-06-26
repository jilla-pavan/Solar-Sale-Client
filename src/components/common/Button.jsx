import React from 'react';
import { Link } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';

const Button = ({
  children,
  variant = 'primary',
  onClick,
  className = '',
  type = 'button',
  href,
  to,
  isScrollLink = false,
  target,
  rel,
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center font-heading font-medium tracking-wide transition-all duration-300 rounded-button text-sm md:text-base px-6 py-3.5 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-light focus:ring-primary shadow-sm hover:shadow-md",
    secondary: "bg-secondary text-primary hover:bg-secondary-light focus:ring-secondary shadow-sm hover:shadow-md",
    ghost: "bg-transparent border border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#128C7E] focus:ring-[#25D366] shadow-sm hover:shadow-md"
  };

  const selectedClass = `${baseStyle} ${variants[variant]} ${className}`;

  if (isScrollLink && to) {
    return (
      <ScrollLink
        to={to}
        spy={true}
        smooth={true}
        offset={-80}
        duration={500}
        onClick={onClick}
        className={`${selectedClass} cursor-pointer`}
        {...props}
      >
        {children}
      </ScrollLink>
    );
  }

  if (to) {
    return (
      <Link to={to} className={selectedClass} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={selectedClass} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={selectedClass} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default Button;
