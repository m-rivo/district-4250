import { m } from '#/paraglide/messages'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import MembersListTable from '#/components/members/MembersListTable'
import { useBreadcrumbs } from '#/components/context/BreadcrumbContext'

export const Route = createFileRoute('/_app/members/')({
  component: MembersPage,
})

function MembersPage() {
  const [clubIds, setClubIds] = useState<string[]>([])

  const { setBreadcrumbs } = useBreadcrumbs()

  useEffect(() => {
    setBreadcrumbs([{ label: m.members() }])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <section className="rounded-2xl p-6 sm:p-8">
      <h1 className="mb-3 text-4xl font-bold sm:text-5xl">{m.members()}</h1>

      <MembersListTable
        clubIds={clubIds}
        onClubIdsChange={setClubIds}
        canFilterClubs
      />
    </section>
  )
}
