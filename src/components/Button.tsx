import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'heroOutline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#FFD900] text-[#101014] hover:bg-[#EBC700] font-semibold border border-transparent shadow-xs',
  secondary:
    'bg-[#102D91] text-white hover:bg-[#0B216E] font-semibold border border-transparent shadow-xs',
  outline:
    'bg-white text-[#102D91] hover:bg-[#F3F5FB] font-semibold border border-[#102D91]/25',
  ghost:
    'bg-transparent text-[#102D91] hover:bg-[#102D91]/8 font-medium border border-transparent',
  heroOutline:
    'bg-white/10 text-white hover:bg-white/20 font-semibold border border-white/40 backdrop-blur-xs',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm min-h-[40px]',
  md: 'px-5 py-2.5 text-sm min-h-[44px]',
  lg: 'px-6 py-3 text-base min-h-[48px]',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD900]';

type NativeButtonProps = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type RouterLinkButtonProps = SharedButtonProps &
  Omit<LinkProps, 'className' | 'children'> & {
    as: 'link';
  };

type ExternalAnchorButtonProps = SharedButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

export type ButtonProps =
  | NativeButtonProps
  | RouterLinkButtonProps
  | ExternalAnchorButtonProps;

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (props.as === 'link') {
    const { as: _as, variant: _v, size: _s, className: _c, children: _ch, ...linkProps } = props;
    return (
      <Link className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  if (props.as === 'a') {
    const { as: _as, variant: _v, size: _s, className: _c, children: _ch, ...anchorProps } = props;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as: _as, variant: _v, size: _s, className: _c, children: _ch, ...buttonProps } = props;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
