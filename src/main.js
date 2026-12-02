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

/* ---------- Badge buka/tutup, waktu Jakarta ---------- */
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

  openBadge.textContent = isOpen ? 'Buka sekarang · tutup 21.00' : 'Tutup · buka 07.00'
  if (openDot) {
    openDot.classList.toggle('bg-sage', isOpen)
    openDot.classList.toggle('bg-clay', !isOpen)
  }
}

/* ---------- Endless photo strip ---------- */
const gallery = document.querySelector('[data-gallery]')
const galleryTrack = gallery?.querySelector('[data-gallery-track]')

if (gallery && galleryTrack) {
  const photos = [
    { src: '/images/drinks.webp', alt: "Dua minuman dingin di gelas Ollie's, di atas meja bar" },
    { src: '/images/butadon.webp', alt: 'Rice bowl butadon dengan babi, bayam, dan wijen' },
    { src: '/images/interior.webp', alt: 'Dinding hijau dan bangku panjang di ruang makan' },
    { src: '/images/salad.webp', alt: 'Salad ayam panggang dengan tomat dan saus' },
    { src: '/images/spread.webp', alt: 'Rice bowl, kaya toast, kue, dan es kopi di atas meja' },
    { src: '/images/interior-2.webp', alt: 'Meja dan kursi di dalam kafe' },
    { src: '/images/storefront.webp', alt: "Bagian depan Ollie's Cafe & Eatery malam hari" },
    { src: '/images/hero.webp', alt: 'Ruang makan dengan lampion merah di langit-langit' },
  ]

  // Three copies of the set: the strip starts in the middle one.
  for (let copy = 0; copy < 3; copy += 1) {
    photos.forEach((photo) => {
      const figure = document.createElement('figure')
      figure.className = 'w-[72%] shrink-0 sm:w-[46%] md:w-[32%] lg:w-[23%]'

      const frame = document.createElement('div')
      frame.className = 'overflow-hidden rounded-2xl bg-cream-deep'

      const img = document.createElement('img')
      img.src = photo.src
      img.alt = photo.alt
      img.loading = 'lazy'
      img.className = 'aspect-[3/4] w-full object-cover'

      frame.appendChild(img)
      figure.appendChild(frame)
      galleryTrack.appendChild(figure)
    })
  }

  let index = photos.length

  const stepSize = () => {
    const first = galleryTrack.firstElementChild
    if (!first) return 0
    const gap = parseFloat(getComputedStyle(galleryTrack).columnGap || '12') || 12
    return first.getBoundingClientRect().width + gap
  }

  const position = (animate) => {
    galleryTrack.style.transition = animate
      ? 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)'
      : 'none'
    galleryTrack.style.transform = `translate3d(${-index * stepSize()}px, 0, 0)`
  }

  // Keep the index inside the middle copy so the strip never reaches an end.
  const normalise = () => {
    const first = photos.length
    const last = photos.length * 2

    while (index >= last) index -= photos.length
    while (index < first) index += photos.length

    position(false)
  }

  let normaliseTimer
  const move = (direction) => {
    index += direction
    position(true)
    window.clearTimeout(normaliseTimer)
    normaliseTimer = window.setTimeout(normalise, 600)
  }

  position(false)

  let resizeTimer
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => position(false), 120)
  })

  gallery.querySelector('[data-gallery-prev]')?.addEventListener('click', () => move(-1))
  gallery.querySelector('[data-gallery-next]')?.addEventListener('click', () => move(1))
}
