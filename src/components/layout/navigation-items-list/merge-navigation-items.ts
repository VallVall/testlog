import type { NavItem } from './types'

export interface NavMergeConfig {
  path: string
  children: NavItem[]
}

export function mergeNavigationItems(items: NavItem[], config: NavMergeConfig[]): NavItem[] {
  return items.map((item) => {
    const mergedChildren = item.children
      ? mergeNavigationItems(item.children, config)
      : undefined

    const match = config.find((c) => c.path === item.path)
    if (match) {
      return { ...item, children: [...(mergedChildren ?? []), ...match.children] }
    }
    return mergedChildren ? { ...item, children: mergedChildren } : item
  })
}
