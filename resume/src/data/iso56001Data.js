export const ISO_56001_STATUSES = /** @type {const} */ (['not_started', 'in_progress', 'in_place'])

export const ISO_56001_STATUS_LABELS = {
  not_started: 'Not started',
  in_progress: 'In progress',
  in_place: 'In place',
}

/**
 * Minimal starter dataset (from your shared sheet screenshot: clause 10.1 + 10.2).
 * You can extend this list with more clauses/items anytime.
 */
export const ISO_56001_CLAUSES = [
  {
    clause: '10.1',
    title: 'Continual improvement',
    summary: 'Improve the IMS on an ongoing basis.',
    items: [
      'Continually improve suitability of the IMS',
      'Continually improve adequacy of the IMS',
      'Continually improve effectiveness of the IMS',
      'Continually improve efficiency of the IMS',
    ],
  },
  {
    clause: '10.2',
    title: 'Nonconformity and corrective action',
    summary: 'Correct issues, remove causes and prevent recurrence.',
    items: [
      'React to nonconformity',
      'Control and correct the nonconformity as applicable',
      'Deal with consequences as applicable',
      'Evaluate need for action to eliminate root causes',
      'Review and analyse the nonconformity',
      'Determine causes of the nonconformity',
      'Determine whether similar nonconformities exist or could occur elsewhere',
      'Implement needed action',
      'Review effectiveness of corrective action',
      'Make changes to the IMS where necessary',
      'Ensure corrective actions are appropriate to the effects of the nonconformity',
      'Keep evidence of the nature of nonconformities and subsequent actions',
      'Keep evidence of corrective action results',
    ],
  },
]

