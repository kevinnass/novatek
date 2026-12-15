export interface BreadcrumbItem {
  name: string
  path: string
}

export function useJsonLd(schema: Record<string, unknown> | (() => Record<string, unknown>)) {
  useHead(() => {
    const resolved = typeof schema === 'function' ? schema() : schema
    return {
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(resolved),
        },
      ],
    }
  })
}

export function useBreadcrumbJsonLd(items: BreadcrumbItem[] | (() => BreadcrumbItem[])) {
  const config = useRuntimeConfig()
  const baseUrl = config.public.siteUrl.replace(/\/$/, '')

  useJsonLd(() => {
    const resolvedItems = typeof items === 'function' ? items() : items
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: resolvedItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${baseUrl}${item.path}`,
      })),
    }
  })
}
