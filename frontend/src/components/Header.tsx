// import { InstagramIcon } from './icons/instagram.icon.tsx'
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from 'lucide-react'
import { useSidebar } from './ui/sidebar.tsx'
import { Button } from './ui/button.tsx'
import { Separator } from './ui/separator.tsx'
import { HeaderBreadcrumb } from './HeaderBreadcrumb.tsx'

export default function Header() {
  const { toggleSidebar, state } = useSidebar()

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 sticky top-0 bg-background z-50">
      <div className="flex items-center gap-2 px-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label={state === 'expanded' ? 'collapse' : 'expand'}
          type="button"
          onClick={toggleSidebar}
          className="-ml-1"
        >
          {state === 'expanded' && <PanelLeftCloseIcon></PanelLeftCloseIcon>}
          {state === 'collapsed' && <PanelLeftOpenIcon></PanelLeftOpenIcon>}
        </Button>

        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />
        <HeaderBreadcrumb />
      </div>
    </header>
  )
}
/* 
  <a
  href="https://www.instagram.com"
  target="_blank"
  rel="noreferrer"
  className="hidden rounded-xl p-2 text-(--sea-ink-soft) transition hover:bg-(--link-bg-hover) hover:text-(--sea-ink) sm:block"
>
  <span className="sr-only">Go to District 4250 Instagram</span>
  <InstagramIcon className="h-6 w-6" />
</a>
*/
