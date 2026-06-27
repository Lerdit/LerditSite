import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} — LERDIT`
      : 'LERDIT — Software Engineering Studio'
  }, [title])
}
