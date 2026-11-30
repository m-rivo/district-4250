import {
  CogIcon,
  GlobeIcon,
  HandshakeIcon,
  HomeIcon,
  MoonIcon,
  SettingsIcon,
  UserRoundIcon,
  Users2Icon,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '@/components/ui/sidebar'
import { Link, useMatchRoute } from '@tanstack/react-router'
import LogoutButton from './LogoutButton'
import { m } from '#/paraglide/messages.js'
import ThemeToggle from './ThemeToggle'
import ParaglideLocaleSwitcher from './LocaleSwitcher'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { getCurrentUser } from '#/functions/auth/auth.functions'
import { useQuery } from '@tanstack/react-query'
import { Skeleton } from './ui/skeleton'

// TODO: change cog icon for image
// TODO: change DE for ES

export function AppSidebar() {
  const matchRoute = useMatchRoute()

  const navItems = [
    { to: '/', label: m.home_page(), icon: HomeIcon, fuzzy: false },
    { to: '/members', label: m.members(), icon: Users2Icon, fuzzy: true },
    { to: '/clubs', label: 'Clubs', icon: CogIcon, fuzzy: true },
    { to: '/projects', label: 'Projects', icon: HandshakeIcon, fuzzy: true },
    {
      to: '/my-profile',
      label: m.my_profile(),
      icon: UserRoundIcon,
      fuzzy: true,
    },
  ]

  const { data: user, isPending } = useQuery({
    queryKey: ['current-user'],
    queryFn: () => getCurrentUser(),
  })

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link to="/">
                <CogIcon className="text-primary" />
                <span>District 4250</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.to}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.label}
                    isActive={Boolean(
                      matchRoute({ to: item.to, fuzzy: item.fuzzy }),
                    )}
                  >
                    <Link to={item.to}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Settings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <ThemeToggle />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <ParaglideLocaleSwitcher />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <SidebarMenu>
          {isPending ? (
            <Skeleton className="h-8 w-full" />
          ) : (
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip={m.my_profile()}
                size="lg"
                className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <Link to="/">
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={user?.name} alt={user?.name} />
                    <AvatarFallback className="rounded-lg">
                      {user?.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{user?.name}</span>
                    <span className="truncate text-xs">{user?.email}</span>
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}

          <SidebarMenuItem>
            <LogoutButton />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
