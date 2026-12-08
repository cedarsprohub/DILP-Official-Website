import Link from 'next/link';

/* =========================================================================
   The one button in the design, in its six fills and six sizes.

   Every filled button lightens its own fill on hover. Tailwind has no
   utility for color-mix, so the lighter shade is handed to the element as
   the custom property --btn-hover and applied with an arbitrary variant.
   ========================================================================= */

const VARIANTS = {
  blue: {
    className: 'bg-blue-6 text-white hover:shadow-[var(--shadow-md)]',
    hover: 'color-mix(in srgb, #0040a1 82%, #fff)',
  },
  yellow: {
    className: 'bg-yellow-6 text-black hover:shadow-[0_12px_26px_-14px_rgba(255,200,90,0.9)]',
    hover: 'color-mix(in srgb, #ffc85a 70%, #fff)',
  },
  'yellow-alt': {
    className: 'bg-yellow-6 text-yellow-ink-strong hover:shadow-[0_12px_26px_-14px_rgba(255,200,90,0.9)]',
    hover: 'color-mix(in srgb, #ffc85a 70%, #fff)',
  },
  black: {
    className: 'bg-black text-white hover:shadow-[var(--shadow-md)]',
    hover: 'color-mix(in srgb, #000 82%, #fff)',
  },
  outline: {
    className:
      'bg-white border-[1.3px] border-[#c3c6d6] text-blue-6 hover:border-blue-5 hover:shadow-[var(--shadow-md)]',
    hover: '#f4f8fe',
  },
  white: {
    className: 'bg-white text-green-11 hover:shadow-[var(--shadow-md)]',
    hover: '#fff',
  },
  'ghost-blue': {
    className: 'border border-blue-5 text-white hover:border-white',
    hover: 'rgba(255, 255, 255, 0.14)',
  },
  /* The quieter of the two track-hero buttons. */
  paper: {
    className:
      'border border-hairline-2 bg-white text-dark hover:border-blue-2 hover:shadow-[var(--shadow-md)]',
    hover: '#fff',
  },
};

const SIZES = {
  xs: 'px-4 py-[10px] text-[12px]',
  sm: 'px-5 py-3 text-[13px]',
  md: 'px-[26px] py-[15px] text-[13px]',
  nav: 'px-[22px] py-[13px] text-[13px]',
  /* The opportunity card's call to action: a pixel taller than md. */
  cta: 'px-[26px] py-4 text-[13px]',
  lg: 'px-7 py-4 text-[14px] w760:px-[22px] w760:py-3.5',
  'pill-12': 'px-5 py-3 text-[12px]',
  /* The pair under a track hero. */
  track: 'px-[30px] py-4 text-[15px] w760:px-6 w760:py-3.5 w760:text-[14px]',
  /* The "In focus" card on the articles hub. */
  feature: 'px-4 py-3 text-[14px]',
  /* The partnership and donation calls to action on Get involved. */
  enquiry: 'px-6 py-4 text-[14px]',
};

/* Family and weight are settled here rather than by stacking utilities,
   because two font-family (or two font-weight) classes on one element are
   decided by Tailwind's own stylesheet order, not by the class string. The
   rules below reproduce the cascade of the stylesheet they came from: the
   base is Nunito Sans at 600, pill-12 and the white fill switch to Poppins,
   and lg, pill-12 and the white fill each carry their own weight. */
function fontFor(size, variant) {
  const family = size === 'pill-12' || variant === 'white' ? 'font-alt' : 'font-body';
  if (size === 'lg' || size === 'track' || size === 'enquiry') return `${family} font-bold`;
  if (size === 'pill-12' || variant === 'white') return `${family} font-medium`;
  return `${family} font-semibold`;
}

const BASE =
  'group/btn inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] ' +
  'tracking-[0.2px] whitespace-nowrap transition-[transform,box-shadow,background-color,color,border-color] ' +
  'duration-[180ms] ease-(--ease-brand) hover:-translate-y-0.5 active:translate-y-0 ' +
  'hover:bg-(--btn-hover)';

export default function Button({
  variant = 'blue',
  size = 'md',
  href,
  className = '',
  style,
  children,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.blue;
  const classes = [BASE, v.className, SIZES[size] || SIZES.md, fontFor(size, variant), className]
    .filter(Boolean)
    .join(' ');
  const merged = { '--btn-hover': v.hover, ...style };

  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      return (
        <a href={href} className={classes} style={merged} {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} style={merged} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} style={merged} {...rest}>
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------
   Icon box. The Figma icon exports carry their own intrinsic leaf size (the
   clock glyph is 17.92px inside a 20px frame), so the wrapper reproduces the
   designed outer box while the SVG keeps its exact dimensions.
   ------------------------------------------------------------------------- */

const ICO_SIZES = { 16: 'size-4', 20: 'size-5', 24: 'size-6', 28: 'size-7' };

export function Ico({ src, size = 20, className = '', rotate = false }) {
  return (
    <span className={`grid flex-none place-items-center ${ICO_SIZES[size]} ${className}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className={`h-auto w-auto max-w-none ${rotate ? '-rotate-90' : ''}`}
      />
    </span>
  );
}

/* icon-arrow-right exports pointing down, so the design rotates it -90deg.
   Inside a button it slides forward on hover. */
export function ArrowIcon({ size = 16, className = '' }) {
  return (
    <Ico
      src="/assets/svg/icon-arrow-right.svg"
      size={size}
      rotate
      className={`transition-[translate] duration-200 ease-(--ease-brand) group-hover/btn:translate-x-[3px] ${className}`}
    />
  );
}
