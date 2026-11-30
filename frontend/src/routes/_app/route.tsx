import { AppSidebar } from '#/components/AppSidebar'
import { BreadcrumbProvider } from '#/components/context/BreadcrumbContext'
import Header from '#/components/Header'
import { SidebarInset, SidebarProvider } from '#/components/ui/sidebar'
import { TooltipProvider } from '#/components/ui/tooltip'
import { getCurrentUser } from '#/functions/auth/auth.functions'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_app')({
  beforeLoad: async () => {
    const user = await getCurrentUser()

    if (!user) {
      throw redirect({ to: '/login' })
    }

    return { user }
  },
  component: AppLayout,
})

function AppLayout() {
  return (
    <BreadcrumbProvider>
      <TooltipProvider>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <Header />
            <main className="flex flex-1 flex-col gap-4 p-4 pt-0">
              <Outlet />
            </main>
          </SidebarInset>
        </SidebarProvider>
      </TooltipProvider>
    </BreadcrumbProvider>
  )
}
