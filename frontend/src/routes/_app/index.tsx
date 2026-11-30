import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { Skeleton } from '#/components/ui/skeleton'
import { getCurrentUser } from '#/functions/auth/auth.functions'
import { m } from '#/paraglide/messages'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

// TODO: agrega redes sociales e info del distrito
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
export const Route = createFileRoute('/_app/')({
  component: Homepage,
})

function Homepage() {
  const { data: user, isPending } = useQuery({
    queryKey: ['current-user'],
    queryFn: () => getCurrentUser(),
  })

  return (
    <Card className="rise-in text-5xl font-bold border-primary">
      <CardHeader>
        {isPending ? (
          <>
            <Skeleton className="h-12 w-md" />
            <Skeleton className="h-8 w-xs" />
          </>
        ) : (
          <>
            <CardTitle>{m.welcome() + ' ' + user?.name || 'User'}!</CardTitle>
            <CardDescription>{m.welcome_to_app()}</CardDescription>
          </>
        )}
      </CardHeader>
      <CardContent></CardContent>
    </Card>
  )
}
