import { useEffect } from 'react'
import { useTranslation } from '../i18n/LocaleContext'

export function useDocumentMeta() {
  const { t } = useTranslation()

  useEffect(() => {
    document.title = t.meta.title

    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }
    description.content = t.meta.description
  }, [t])
}
