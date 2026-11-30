import { Link, useLocation } from '@tanstack/react-router'
import { Fragment } from 'react'
import { useBreadcrumbs } from '#/components/context/BreadcrumbContext'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './ui/breadcrumb'
import { m } from '#/paraglide/messages'

export function HeaderBreadcrumb() {
  const location = useLocation()
  const { breadcrumbs } = useBreadcrumbs()

  const isHome = location.pathname === '/'

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          {isHome ? (
            <BreadcrumbPage>{m.home_page()}</BreadcrumbPage>
          ) : (
            <BreadcrumbLink asChild>
              <Link to="/">{m.home_page()}</Link>
            </BreadcrumbLink>
          )}
        </BreadcrumbItem>

        {breadcrumbs.map((breadcrumb, index) => {
          const isLast = index === breadcrumbs.length - 1

          return (
            <Fragment key={`${breadcrumb.label}-${index}`}>
              <BreadcrumbSeparator className="hidden md:block" />

              <BreadcrumbItem>
                {isLast || !breadcrumb.href ? (
                  <BreadcrumbPage>{breadcrumb.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={breadcrumb.href as never}>
                      {breadcrumb.label}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
