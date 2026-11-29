import type { JobDraft } from '../types'

export type Errors = Partial<Record<'company' | 'role' | 'link', string>>

export function validate(draft: JobDraft): Errors {
  const errors: Errors = {}
  if (!draft.company.trim()) errors.company = 'Enter the company name'
  if (!draft.role.trim()) errors.role = 'Enter the job title'
  if (draft.link && !/^https?:\/\//.test(draft.link)) {
    errors.link = 'Enter a full link starting with https://'
  }
  return errors
}
