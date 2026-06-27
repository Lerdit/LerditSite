import { useRef, useEffect } from 'react'

export default function Terminal({ title = 'lerdit — zsh — 80×24', program, cliName = 'lerdit' }) {
  const bodyRef = useRef(null)
  const cancelledRef = useRef(false)

  useEffect(() => {
    const el = bodyRef.current
    if (!el) return
    cancelledRef.current = false

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const promptHtml =
      `<span class="prompt">${cliName}</span>` +
      ` <span class="path">~/studio</span>` +
      ` <span class="prompt">›</span> `

    function staticRender() {
      let html = ''
      program.forEach((step) => {
        html += `<div class="line">${promptHtml}<span class="cmd">${step.cmd}</span></div>`
        step.out.forEach((o) => { html += `<div class="line">${o}</div>` })
        html += '<div class="line">&nbsp;</div>'
      })
      html += `<div class="line">${promptHtml}<span class="term-cursor"></span></div>`
      el.innerHTML = html
    }

    async function typeRun() {
      el.innerHTML = ''

      for (const step of program) {
        if (cancelledRef.current) return

        const lineEl = document.createElement('div')
        lineEl.className = 'line'
        lineEl.innerHTML = `${promptHtml}<span class="cmd"></span><span class="term-cursor"></span>`
        el.appendChild(lineEl)
        const cmdEl = lineEl.querySelector('.cmd')
        const cur = lineEl.querySelector('.term-cursor')

        for (const char of step.cmd) {
          if (cancelledRef.current) return
          cmdEl.textContent += char
          await new Promise((r) => setTimeout(r, 32 + Math.random() * 42))
        }

        if (cancelledRef.current) return
        cur?.remove()

        for (const outLine of step.out) {
          if (cancelledRef.current) return
          const outEl = document.createElement('div')
          outEl.className = 'line'
          outEl.innerHTML = outLine
          outEl.style.opacity = '0'
          el.appendChild(outEl)
          requestAnimationFrame(() => {
            if (cancelledRef.current) return
            outEl.style.transition = 'opacity .25s'
            outEl.style.opacity = '1'
          })
          await new Promise((r) => setTimeout(r, 230))
        }

        if (cancelledRef.current) return
        const spacer = document.createElement('div')
        spacer.className = 'line'
        spacer.innerHTML = '&nbsp;'
        el.appendChild(spacer)

        await new Promise((r) => setTimeout(r, 520))
      }

      if (!cancelledRef.current) {
        const idleEl = document.createElement('div')
        idleEl.className = 'line'
        idleEl.innerHTML = `${promptHtml}<span class="term-cursor"></span>`
        el.appendChild(idleEl)
      }
    }

    if (reduce) {
      staticRender()
      return
    }

    let started = false
    const tio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started && !cancelledRef.current) {
            started = true
            setTimeout(() => { if (!cancelledRef.current) typeRun() }, 450)
            tio.disconnect()
          }
        })
      },
      { threshold: 0.3 }
    )

    tio.observe(el)

    return () => {
      cancelledRef.current = true
      tio.disconnect()
    }
  }, []) // intentional empty deps: animation is one-shot on mount

  return (
    <div className="terminal">
      <div className="term-bar">
        <span className="left">
          <span className="pip" />
          {title}
        </span>
        <span className="right">
          <span className="live-dot" />
          connected
        </span>
      </div>
      <div className="term-body" ref={bodyRef} />
    </div>
  )
}
