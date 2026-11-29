import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App, { STORAGE_KEY } from './App'

function column(name: string) {
  return screen.getByRole('region', { name: new RegExp(`^${name}`) })
}

describe('App', () => {
  it('shows the demo applications in their columns', () => {
    render(<App />)
    expect(within(column('Offer')).getByText('Quill Software')).toBeInTheDocument()
    expect(within(column('Interview')).getByText('Northwind Digital')).toBeInTheDocument()
  })

  it('adds a new application through the form and saves it', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: '+ Add application' }))
    const dialog = screen.getByRole('dialog', { name: 'Add application' })

    // Submitting empty shows validation errors.
    await user.click(within(dialog).getByRole('button', { name: 'Add application' }))
    expect(within(dialog).getByText('Enter the company name')).toBeInTheDocument()

    await user.type(within(dialog).getByLabelText(/Company/), 'Initech')
    await user.type(within(dialog).getByLabelText(/Job title/), 'React Developer')
    await user.click(within(dialog).getByRole('button', { name: 'Add application' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(within(column('Applied')).getByText('Initech')).toBeInTheDocument()
    expect(window.localStorage.getItem(STORAGE_KEY)).toContain('Initech')
  })

  it('moves a card to another column with the keyboard-friendly select', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.selectOptions(
      screen.getByLabelText('Move Web Developer at Lumen Studio to'),
      'interview',
    )

    expect(within(column('Interview')).getByText('Lumen Studio')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Moved Web Developer at Lumen Studio to Interview')
  })

  it('filters the board with search', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Search'), 'quill')

    expect(screen.getByText('Quill Software')).toBeInTheDocument()
    expect(screen.queryByText('Lumen Studio')).not.toBeInTheDocument()
  })
})
