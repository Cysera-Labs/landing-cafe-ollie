import './style.css'

/* ---------- Mobile navigation ---------- */
const menuToggle = document.querySelector('[data-menu-toggle]')
const mobileNav = document.querySelector('[data-mobile-nav]')

const menuIcons = menuToggle ? menuToggle.querySelectorAll('[data-menu-icon]') : []

const setMenuOpen = (open) => {
  if (!menuToggle || !mobileNav) return
  menuToggle.setAttribute('aria-expanded', String(open))
  mobileNav.classList.toggle('hidden', !open)
  menuIcons.forEach((icon) => {
    icon.classList.toggle('hidden', icon.dataset.menuIcon !== (open ? 'close' : 'open'))
  })
}

menuToggle?.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true')
})

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false))
})

/* ---------- Header on scroll ---------- */
const header = document.querySelector('[data-header]')

const syncHeader = () => {
  if (!header) return
  const scrolled = window.scrollY > 24
  header.classList.toggle('border-ink/10', scrolled)
  header.classList.toggle('bg-cream/85', scrolled)
  header.classList.toggle('backdrop-blur-md', scrolled)
  header.classList.toggle('border-transparent', !scrolled)
  header.classList.toggle('bg-transparent', !scrolled)
}

syncHeader()
window.addEventListener('scroll', syncHeader, { passive: true })

/* ---------- Reveal on scroll ---------- */
const revealItems = document.querySelectorAll('.reveal')

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
  )

  revealItems.forEach((item) => observer.observe(item))
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'))
}

/* ---------- Live "open now" badge (Jakarta time) ---------- */
const openBadge = document.querySelector('[data-open-status]')
const openDot = document.querySelector('[data-open-dot]')

if (openBadge) {
  const jakarta = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })

  const timeParts = jakarta.format(new Date()).split(':')
  const minutesNow = Number(timeParts[0]) * 60 + Number(timeParts[1])
  const opens = 7 * 60
  const closes = 21 * 60
  const isOpen = minutesNow >= opens && minutesNow < closes

  openBadge.textContent = isOpen ? 'Open now · closes 9 PM' : 'Closed · opens 7 AM'
  if (openDot) {
    openDot.classList.toggle('bg-sage', isOpen)
    openDot.classList.toggle('bg-clay', !isOpen)
  }
}
