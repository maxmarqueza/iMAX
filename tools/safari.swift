import AppKit
import WebKit
// Portada 3D en el motor de Safari de computadora, sin abrir Safari: abre la página en una ventana fuera de la vista y guarda la foto de un momento.
// Preparar (una vez): swiftc -O tools/safari.swift -o tools/lab/safari
// Uso: tools/lab/safari "http://localhost:4173/opciones/portada-historia/?fijo=9000" salida.jpg 1440 900 6 28   (ancho, alto, segundos de espera, momento T)
//      tools/lab/safari "http://localhost:4173/opciones/portada-viva/?fijo&v=a" salida.jpg 1440 900 6 4 comprar   (portada viva: segundos que avanza y, si se quiere, el verbo)
let a = CommandLine.arguments, url = URL(string: a[1])!, sal = a[2], w = Double(a[3])!, h = Double(a[4])!, espera = Double(a[5])!
let js = "JSON.stringify({clases: (document.querySelector('.hist') ?? [...document.querySelectorAll('.viva')].find(q => q.offsetHeight))?.className, info: window.__hist?.info?.() ?? window.__viva?.info?.(window.__viva.secciones.findIndex(q => q.esc)) ?? null, listo: window.__hist?.listo ?? null, err: String(window.__error ?? ''), errs: window.__errs ?? null, vis: document.visibilityState, dpr: devicePixelRatio, gl: !!document.createElement('canvas').getContext('webgl2')})"
class D: NSObject, WKNavigationDelegate { func webView(_ v: WKWebView, didFail n: WKNavigation!, withError e: Error) { print("falló", e) }; func webView(_ v: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { print("falló al abrir", e) } }
let app = NSApplication.shared; app.setActivationPolicy(.accessory)
let c = WKWebViewConfiguration(); c.websiteDataStore = .nonPersistent()
c.userContentController.addUserScript(WKUserScript(source: "window.__errs=[];addEventListener('error',e=>__errs.push(String(e.message)));addEventListener('unhandledrejection',e=>__errs.push(String(e.reason)));for(const k of ['error','warn']){const o=console[k];console[k]=(...x)=>{__errs.push(k+': '+x.map(String).join(' ').slice(0,600));o(...x)}}", injectionTime: .atDocumentStart, forMainFrameOnly: true))
let v = WKWebView(frame: NSRect(x: 0, y: 0, width: w, height: h), configuration: c), d = D(); v.navigationDelegate = d
let win = NSWindow(contentRect: NSRect(x: -w - 200, y: 0, width: w, height: h), styleMask: [.borderless], backing: .buffered, defer: false); win.contentView = v; win.orderBack(nil)
v.load(URLRequest(url: url))
// con la ventana escondida, Safari vacía el lienzo después de enseñarlo: se dibuja y se copia a una imagen en el mismo instante
let T = a.count > 6 ? a[6] : "0"
let verbo = a.count > 7 ? a[7] : ""
let copia = "(() => { const V = window.__viva, i = V ? V.secciones.findIndex(q => q.esc) : -1, h = window.__hist, c = V ? V.secciones[i]?.lienzo : document.querySelector('.hist__lienzo'); if (!h && i < 0) return 'sin 3D'; if (V) { if ('\(verbo)') { V.avanzar(i, 3.5); V.secciones[i].ui.poner('\(verbo)'); } V.avanzar(i, \(T)); } else h.ir(\(T), 9000); const g = (V ? V.secciones[i].esc.M.r : h.r).getContext(), w = c.width, H = c.height, px = new Uint8Array(w * H * 4); g.readPixels(0, 0, w, H, g.RGBA, g.UNSIGNED_BYTE, px); let min = 255, n = 0; for (let i = 3; i < px.length; i += 4) { if (px[i] < 255) n++; if (px[i] < min) min = px[i]; } const im = new Image(); im.src = c.toDataURL('image/png'); im.className = c.className; c.after(im); return JSON.stringify({ T: \(T), w, H, alfaMinima: min, pixelesConTransparencia: n }); })()"
DispatchQueue.main.asyncAfter(deadline: .now() + espera - 1.5) { v.evaluateJavaScript(copia) { r, e in print(r ?? "nada", e?.localizedDescription ?? "") } }
DispatchQueue.main.asyncAfter(deadline: .now() + espera) {
  v.evaluateJavaScript(js) { r, e in print(r ?? "nada", e?.localizedDescription ?? "")
    let s = WKSnapshotConfiguration(); s.snapshotWidth = NSNumber(value: w)
    v.takeSnapshot(with: s) { i, e in if let i, let t = i.tiffRepresentation, let b = NSBitmapImageRep(data: t), let j = b.representation(using: .jpeg, properties: [.compressionFactor: 0.88]) { try! j.write(to: URL(fileURLWithPath: sal)); print("guardada") } else { print("sin foto", e as Any) }; exit(0) } }
}
app.run()
