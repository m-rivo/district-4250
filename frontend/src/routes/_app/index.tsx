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
            <CardDescription>
              Welcome to your District 4250 App!
            </CardDescription>
          </>
        )}
      </CardHeader>
      <CardContent></CardContent>
    </Card>
  )
}
