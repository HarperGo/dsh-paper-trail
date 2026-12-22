(() => {
  const doc = document.documentElement
  doc.classList.add('js')

  const revealItems = [...document.querySelectorAll('.reveal')]
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('is-visible'))
  } else {
    const revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    revealItems.forEach(item => revealObserver.observe(item))
  }

  const progress = document.getElementById('scrollProgress')
  const header = document.querySelector('.site-header')
  let framePending = false
  const paintProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop
    const max = document.documentElement.scrollHeight - window.innerHeight
    const pct = max > 0 ? Math.min(100, Math.max(0, (scrollTop / max) * 100)) : 0
    if (progress) progress.style.width = `${pct}%`
    if (header) header.classList.toggle('is-scrolled', scrollTop > 24)
    framePending = false
  }
  const onScroll = () => {
    if (framePending) return
    framePending = true
    requestAnimationFrame(paintProgress)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  paintProgress()

  const copyButton = document.getElementById('copyInstall')
  const installCode = document.getElementById('installCode')
  if (copyButton && installCode) {
    copyButton.addEventListener('click', async () => {
      const text = installCode.textContent.trimEnd()
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        const temp = document.createElement('textarea')
        temp.value = text
        temp.style.position = 'fixed'
        temp.style.opacity = '0'
        document.body.appendChild(temp)
        temp.select()
        document.execCommand('copy')
        temp.remove()
      }
      copyButton.textContent = '已复制 ✓'
      window.setTimeout(() => { copyButton.textContent = '复制命令' }, 1800)
    })
  }

  const video = document.querySelector('.demo-frame video')
  if (video && 'IntersectionObserver' in window && !reduceMotion) {
    const videoObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      }
    }, { threshold: 0.2 })
    videoObserver.observe(video)
  }
})()
