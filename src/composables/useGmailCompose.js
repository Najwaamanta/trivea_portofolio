export const TEAM_RECIPIENTS = [
  {
    id: 'najwa',
    badge: '01',
    name: 'Najwa Azzahra Amanta',
    shortName: 'Najwa',
    email: 'najwaamanta10@gmail.com'
  },
  {
    id: 'syepria',
    badge: '02',
    name: 'Syepria Bilqis Yosya',
    shortName: 'Syepria',
    email: 'bilqissyepria@gmail.com'
  },
  {
    id: 'aulia',
    badge: '03',
    name: 'Aulia Rahmatika',
    shortName: 'Aulia',
    email: 'auliarahmatika145@gmail.com'
  }
]

export const TEAM_EMAILS = TEAM_RECIPIENTS.map((r) => r.email)
export const TEAM_EMAIL = TEAM_EMAILS.join(',')

function buildGreeting(recipients = []) {
  if (!recipients.length || recipients.length >= TEAM_RECIPIENTS.length) {
    return 'Halo Tim TRIVÉA,'
  }
  if (recipients.length === 1) {
    return `Halo ${recipients[0].name},`
  }
  return `Halo ${recipients[0].name} & ${recipients[1].name},`
}

export function buildGmailComposeUrl({
  to = TEAM_EMAIL,
  recipients = [],
  name = '',
  email = '',
  subject = '',
  message = ''
}) {
  const targetTo = Array.isArray(to) ? to.join(',') : to
  const cleanSubject = `[TRIVÉA] ${subject || 'Pesan Baru'}${name ? ` - ${name}` : ''}`
  const greeting = buildGreeting(recipients)

  const bodyLines = [greeting, '']

  if (name || subject) {
    const introName = name ? `Perkenalkan, saya ${name}. ` : ''
    const introTopic = subject
      ? `Saya menghubungi melalui website portofolio TRIVÉA terkait topik "${subject}".`
      : 'Saya menghubungi melalui website portofolio TRIVÉA.'
    bodyLines.push(`${introName}${introTopic}`, '')
  }

  if (message) {
    bodyLines.push(message, '')
  }

  bodyLines.push('Terima kasih atas waktu dan perhatiannya. Saya menantikan balasan Anda.', '')
  bodyLines.push('Salam hangat,')
  bodyLines.push(name || 'Pengunjung Website TRIVÉA')
  if (email) {
    bodyLines.push(`Email: ${email}`)
  }

  const params = new URLSearchParams({
    view: 'cm',
    to: targetTo,
    su: cleanSubject,
    body: bodyLines.join('\n')
  })

  return `https://mail.google.com/mail/?${params.toString()}`
}

export function openGmailCompose(payload) {
  const url = buildGmailComposeUrl(payload)
  const opened = window.open(url, '_blank', 'noopener,noreferrer')
  return { url, opened: Boolean(opened) }
}
