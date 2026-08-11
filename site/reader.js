const poem = document.querySelector('#poem')

const response = await fetch('./source.js', { cache: 'no-store' })
const source = await response.text()
const stanzas = source.split(/\n{3,}/)

for (const stanza of stanzas) {
  const section = document.createElement('section')
  section.className = 'stanza'

  if (!stanza.trimEnd().includes('\n'))
    section.classList.add('is-solitary')

  const pre = document.createElement('pre')
  const code = document.createElement('code')

  code.textContent = stanza
  pre.append(code)
  section.append(pre)
  poem.append(section)
}

const url = URL.createObjectURL(
  new Blob([source], { type: 'text/javascript' })
)

import(url)
