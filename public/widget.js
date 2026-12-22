/* Rondina by jimp.ai – website chat. Embed:
   <script src="https://rondina.jimp.ai/widget.js" data-key="YOUR_KEY" async></script> */
(function () {
  var script = document.currentScript
  if (!script || window.__dimmiLoaded) return
  window.__dimmiLoaded = true
  var key = script.getAttribute('data-key')
  var base = new URL(script.src).origin
  if (!key) return

  function textColor(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex || '')
    if (!m) return '#fff'
    var n = parseInt(m[1], 16)
    var l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
    return l > 0.6 ? '#0F2E2A' : '#fff'
  }

  function build(cfg) {
    var host = document.createElement('div')
    host.setAttribute('data-dimmi', '')
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host
    var fg = textColor(cfg.color)
    var css =
      ':host{all:initial}' +
      '.btn{position:fixed;right:20px;bottom:20px;z-index:2147483000;width:60px;height:60px;border-radius:50%;border:0;cursor:pointer;' +
      'background:' + cfg.color + ';color:' + fg + ';box-shadow:0 8px 24px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;transition:transform .15s}' +
      '.btn:hover{transform:scale(1.06)}.btn svg{width:28px;height:28px}' +
      '.teaser{position:fixed;right:20px;bottom:92px;z-index:2147483000;max-width:260px;background:#fff;color:#0F2E2A;font:15px/1.4 system-ui,-apple-system,Segoe UI,sans-serif;' +
      'padding:12px 34px 12px 14px;border-radius:16px 16px 4px 16px;box-shadow:0 8px 28px rgba(0,0,0,.16);cursor:pointer;opacity:0;transform:translateY(8px);transition:all .25s}' +
      '.teaser.on{opacity:1;transform:none}.teaser b{position:absolute;top:4px;right:6px;width:24px;height:24px;font:18px/24px system-ui;text-align:center;color:#56706A;cursor:pointer}' +
      '.panel{position:fixed;right:20px;bottom:92px;z-index:2147483001;width:380px;height:min(620px,calc(100vh - 120px));border-radius:20px;overflow:hidden;' +
      'box-shadow:0 16px 48px rgba(0,0,0,.25);background:#fff;display:none}' +
      '.panel.on{display:block}.panel iframe{width:100%;height:100%;border:0;display:block}' +
      '@media (max-width:520px){.panel{right:0;bottom:0;width:100vw;height:100%;border-radius:0}.panel.on~.btn{display:none}}'
    var style = document.createElement('style')
    style.textContent = css
    root.appendChild(style)

    var panel = document.createElement('div')
    panel.className = 'panel'
    root.appendChild(panel)

    var teaser = document.createElement('div')
    teaser.className = 'teaser'
    teaser.setAttribute('role', 'button')
    teaser.textContent = cfg.greeting
    var x = document.createElement('b')
    x.textContent = '×'
    x.setAttribute('aria-label', 'Schliessen')
    teaser.appendChild(x)
    root.appendChild(teaser)

    var chatIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke-width="3"/></svg>'
    var closeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
    var btn = document.createElement('button')
    btn.className = 'btn'
    btn.type = 'button'
    btn.setAttribute('aria-label', 'Chat mit ' + cfg.name + ' öffnen')
    btn.innerHTML = chatIcon
    root.appendChild(btn)

    var frame = null
    var open = false
    function hideTeaser(remember) {
      teaser.classList.remove('on')
      setTimeout(function () { teaser.style.display = 'none' }, 250)
      if (remember) try { sessionStorage.setItem('dimmi-teaser', '1') } catch (e) {}
    }
    function setOpen(v) {
      open = v
      if (v && !frame) {
        frame = document.createElement('iframe')
        frame.title = 'Chat mit ' + cfg.name
        frame.allow = 'clipboard-write'
        frame.src = base + '/chat/' + encodeURIComponent(key) + '?embed=1&page=' + encodeURIComponent(location.href.slice(0, 400))
        panel.appendChild(frame)
      }
      panel.classList.toggle('on', v)
      btn.innerHTML = v ? closeIcon : chatIcon
      btn.setAttribute('aria-expanded', String(v))
      if (v) hideTeaser(true)
    }
    btn.addEventListener('click', function () { setOpen(!open) })
    teaser.addEventListener('click', function (e) {
      if (e.target === x) hideTeaser(true)
      else setOpen(true)
    })
    window.addEventListener('message', function (e) {
      if (e.origin !== base || !e.data || e.data.dimmi !== 'close') return
      setOpen(false)
    })
    window.Rondina = window.Dimmi = { open: function () { setOpen(true) }, close: function () { setOpen(false) } }

    var seen = false
    try { seen = sessionStorage.getItem('dimmi-teaser') === '1' } catch (e) {}
    if (!seen && script.getAttribute('data-teaser') !== 'off')
      setTimeout(function () { if (!open) teaser.classList.add('on') }, 4000)

    document.body.appendChild(host)
    if (script.getAttribute('data-open') === 'true') setOpen(true)
  }

  function start() {
    fetch(base + '/api/config/' + encodeURIComponent(key))
      .then(function (r) { return r.json() })
      .then(function (cfg) { if (cfg && cfg.active) build(cfg) })
      .catch(function () {})
  }
  if (document.body) start()
  else document.addEventListener('DOMContentLoaded', start)
})()
