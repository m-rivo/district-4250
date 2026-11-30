// Locale switcher refs:
// - Paraglide docs: https://inlang.com/m/gerre34r/library-inlang-paraglideJs
// - Router example: https://github.com/TanStack/router/tree/main/examples/react/i18n-paraglide#switching-locale
import { getLocale, setLocale } from '#/paraglide/runtime'
import { SidebarMenuButton } from './ui/sidebar'
import { GlobeIcon } from 'lucide-react'

export default function ParaglideLocaleSwitcher() {
  const currentLocale = getLocale()

  return (
    <SidebarMenuButton
      onClick={() => setLocale(currentLocale === 'es' ? 'en' : 'es')}
      tooltip={currentLocale === 'es' ? 'English' : 'Español'}
    >
      <GlobeIcon />
      {currentLocale === 'es' ? 'English' : 'Español'}
    </SidebarMenuButton>
  )
}
