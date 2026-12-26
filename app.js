const find = selector => document.querySelector(selector)
const input = find('input')
const entries = []
for (const [title, links] of Object.entries(groups)) {
  const section = document.createElement('section')
  const heading = document.createElement('h2')
  heading.textContent = title
  section.append(heading)
  for (const [name,url,summary,tags,icon] of links) {
    const card = document.createElement('a')
    card.href = url
    card.rel = 'noreferrer'
    const image = new Image()
    image.src = 'icons/' + icon
    image.alt = ''
    const label = document.createElement('strong')
    label.textContent = name
    const detail = document.createElement('small')
    detail.textContent = summary
    card.append(image,label,detail)
    section.append(card)
    entries.push({card, text:[title,name,summary,tags,url].join(' ').toLowerCase()})
  }
  find('#groups').append(section)
}

function filter() {
  const query = input.value.trim().toLowerCase()
  const words = query.split(/\s+/)
  let count = 0
  for (const {card,text} of entries) {
    card.hidden = !words.every(word => text.includes(word))
    if (!card.hidden) count++
  }
  for (const section of document.querySelectorAll('section')) {
    section.hidden = !section.querySelector('a:not([hidden])')
  }
  find('kbd').hidden = !!input.value
  find('search button').hidden = !input.value
  find('#empty').hidden = count > 0
  find('[role=status]').textContent = query ? '找到 ' + count + ' 个站点' : ''
}
function clearSearch() {
  input.value = ''
  filter()
  input.focus()
}
input.addEventListener('input', filter)
document.querySelectorAll('button').forEach(button => button.onclick = clearSearch)
document.addEventListener('keydown', event => {
  if (event.isComposing || event.metaKey || event.ctrlKey || event.altKey) return
  if (event.key === '/' && event.target !== input) {
    event.preventDefault()
    input.focus()
  }
  if (event.key === 'Escape' && input.value) clearSearch()
})
window.addEventListener('pageshow', filter)
function clock() {
  const now = new Date()
  find('time').textContent = now.toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'short'}) +
    '　' + now.toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false})
}
clock()
setInterval(clock, 10000)