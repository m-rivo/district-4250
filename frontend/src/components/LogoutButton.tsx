import { logout } from '#/functions/auth/auth.functions'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import FullScreenLoader from './FullScreenLoader'
import { SidebarMenuButton } from './ui/sidebar'
import { LogOutIcon } from 'lucide-react'
import { m } from '#/paraglide/messages'

export default function LogoutButton() {
  const navigate = useNavigate()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)

    try {
      await logout()
      await navigate({ to: '/login' })
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
      setIsLoggingOut(false)
    }
  }

  return (
    <>
      <SidebarMenuButton
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="cursor-pointer"
        tooltip={m.logout()}
      >
        <LogOutIcon />
        {m.logout()}
      </SidebarMenuButton>

      {isLoggingOut && <FullScreenLoader />}
    </>
  )
}
