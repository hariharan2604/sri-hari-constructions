import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Minus,
  MoveUpRight,
  Phone,
  Plus,
  Search,
  SlidersHorizontal,
  UserRound,
  X,
  LoaderCircle,
} from 'lucide-react'
import type { ComponentProps } from 'react'

export type IconProps = ComponentProps<typeof ArrowRight>

export const Icons = {
  arrowLeft: (props: IconProps) => <ArrowLeft strokeWidth={1.6} aria-hidden="true" {...props}/>,
  arrowRight: (props: IconProps) => <ArrowRight strokeWidth={1.6} aria-hidden="true" {...props}/>,
  arrowUpRight: (props: IconProps) => <ArrowUpRight strokeWidth={1.6} aria-hidden="true" {...props}/>,
  check: (props: IconProps) => <Check strokeWidth={1.8} aria-hidden="true" {...props}/>,
  download: (props: IconProps) => <Download strokeWidth={1.6} aria-hidden="true" {...props}/>,
  lock: (props: IconProps) => <LockKeyhole strokeWidth={1.6} aria-hidden="true" {...props}/>,
  mail: (props: IconProps) => <Mail strokeWidth={1.6} aria-hidden="true" {...props}/>,
  mapPin: (props: IconProps) => <MapPin strokeWidth={1.6} aria-hidden="true" {...props}/>,
  menu: (props: IconProps) => <Menu strokeWidth={1.6} aria-hidden="true" {...props}/>,
  minus: (props: IconProps) => <Minus strokeWidth={1.6} aria-hidden="true" {...props}/>,
  moveUpRight: (props: IconProps) => <MoveUpRight strokeWidth={1.6} aria-hidden="true" {...props}/>,
  phone: (props: IconProps) => <Phone strokeWidth={1.6} aria-hidden="true" {...props}/>,
  plus: (props: IconProps) => <Plus strokeWidth={1.6} aria-hidden="true" {...props}/>,
  search: (props: IconProps) => <Search strokeWidth={1.6} aria-hidden="true" {...props}/>,
  filters: (props: IconProps) => <SlidersHorizontal strokeWidth={1.6} aria-hidden="true" {...props}/>,
  user: (props: IconProps) => <UserRound strokeWidth={1.6} aria-hidden="true" {...props}/>,
  close: (props: IconProps) => <X strokeWidth={1.6} aria-hidden="true" {...props}/>,
  loading: (props: IconProps) => <LoaderCircle strokeWidth={1.6} aria-hidden="true" {...props}/>,
}
