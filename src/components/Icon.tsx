import type { IconComponent as CoolIconComponent, IconProps as CoolIconProps } from '@coolicons/react'

type IconWrapperProps = Omit<CoolIconProps, 'size' | 'strokeWidth'> & {
  icon?: CoolIconComponent
  size?: CoolIconProps['size']
  strokeWidth?: CoolIconProps['strokeWidth']
}

export default function Icon({
  icon: IconComponent,
  size = 21,
  strokeWidth = 1.5,
  className = '',
  ...props
}: IconWrapperProps) {
  if (!IconComponent) return null

  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      {...props}
    />
  )
}