import SwiftUI
import WebKit

/// Adressen der App. Die Web-App liegt im Bundle und wird über ein eigenes Schema
/// ausgeliefert, damit der Stockfish-Worker und das WASM wie auf einem Server laden.
enum AppConfig {
    static let scheme = "app"
    static let host = "endspielgott"
    static let startPage = "bauern-generator-sf.html"
    /// Server für die KI-Erklärungen (/api/explain) und Basis der Challenge-Links.
    static let publicBaseURL = URL(string: "https://endspielgott.vercel.app")!
}

struct GameWebView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(BundleSchemeHandler(), forURLScheme: AppConfig.scheme)

        let shareBase = AppConfig.publicBaseURL.appendingPathComponent(AppConfig.startPage).absoluteString
        config.userContentController.addUserScript(WKUserScript(
            source: "window.ENDSPIELGOTT_SHARE_BASE = '\(shareBase)';",
            injectionTime: .atDocumentStart,
            forMainFrameOnly: true
        ))

        config.userContentController.add(context.coordinator, name: "haptic")
        // Töne werden im Browser erzeugt und sollen ohne Extra-Tipp spielen.
        config.mediaTypesRequiringUserActionForPlayback = []

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.isOpaque = false
        webView.backgroundColor = .clear
        webView.scrollView.backgroundColor = .clear
        webView.uiDelegate = context.coordinator
        webView.navigationDelegate = context.coordinator
        webView.load(URLRequest(url: URL(string: "\(AppConfig.scheme)://\(AppConfig.host)/\(AppConfig.startPage)")!))
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    func makeCoordinator() -> Coordinator { Coordinator() }

    /// Zeigt die alert()/prompt()-Dialoge der Web-App nativ an und öffnet fremde Links in Safari.
    final class Coordinator: NSObject, WKUIDelegate, WKNavigationDelegate, WKScriptMessageHandler {
        /// Haptik für Züge und Rückmeldungen; die Web-App schickt nur den Namen der Stärke.
        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.name == "haptic", let style = message.body as? String else { return }
            switch style {
            case "success": UINotificationFeedbackGenerator().notificationOccurred(.success)
            case "error": UINotificationFeedbackGenerator().notificationOccurred(.error)
            case "heavy": UIImpactFeedbackGenerator(style: .heavy).impactOccurred()
            case "medium": UIImpactFeedbackGenerator(style: .medium).impactOccurred()
            default: UIImpactFeedbackGenerator(style: .light).impactOccurred()
            }
        }

        func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
            let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
            present(alert, from: webView, fallback: completionHandler)
        }

        func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String,
                     defaultText: String?, initiatedByFrame frame: WKFrameInfo,
                     completionHandler: @escaping (String?) -> Void) {
            let alert = UIAlertController(title: nil, message: prompt, preferredStyle: .alert)
            alert.addTextField { $0.text = defaultText }
            alert.addAction(UIAlertAction(title: "Kopieren", style: .default) { _ in
                UIPasteboard.general.string = alert.textFields?.first?.text
                completionHandler(alert.textFields?.first?.text)
            })
            alert.addAction(UIAlertAction(title: "Abbrechen", style: .cancel) { _ in completionHandler(nil) })
            present(alert, from: webView) { completionHandler(nil) }
        }

        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = navigationAction.request.url, navigationAction.targetFrame?.isMainFrame != false,
                  url.scheme != AppConfig.scheme, url.scheme != "about" else {
                decisionHandler(.allow)
                return
            }
            UIApplication.shared.open(url)
            decisionHandler(.cancel)
        }

        private func present(_ alert: UIAlertController, from webView: WKWebView, fallback: @escaping () -> Void) {
            guard let controller = webView.window?.rootViewController else {
                fallback()
                return
            }
            controller.present(alert, animated: true)
        }
    }
}

/// Liefert die gebündelten Web-Dateien aus und reicht /api/*-Aufrufe an den Server weiter.
final class BundleSchemeHandler: NSObject, WKURLSchemeHandler {
    private let lock = NSLock()
    private var running: [ObjectIdentifier: URLSessionDataTask?] = [:]

    private static let mimeTypes = [
        "html": "text/html; charset=utf-8",
        "js": "text/javascript; charset=utf-8",
        "wasm": "application/wasm",
        "css": "text/css; charset=utf-8",
        "json": "application/json",
        "png": "image/png",
        "svg": "image/svg+xml",
    ]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else {
            task.didFailWithError(URLError(.badURL))
            return
        }
        if url.path.hasPrefix("/api/") {
            forward(task, url: url)
        } else {
            serveFile(task, url: url)
        }
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {
        lock.lock()
        let dataTask = running.removeValue(forKey: ObjectIdentifier(task))
        lock.unlock()
        dataTask??.cancel()
    }

    private func serveFile(_ task: WKURLSchemeTask, url: URL) {
        let name = url.path == "/" ? AppConfig.startPage : String(url.path.dropFirst())
        guard !name.contains(".."),
              let webRoot = Bundle.main.resourceURL?.appendingPathComponent("web"),
              let data = try? Data(contentsOf: webRoot.appendingPathComponent(name), options: .mappedIfSafe) else {
            respond(task, url: url, status: 404, contentType: "text/plain", body: Data("Nicht gefunden".utf8))
            return
        }
        let type = Self.mimeTypes[url.pathExtension.lowercased()] ?? "application/octet-stream"
        respond(task, url: url, status: 200, contentType: type, body: data)
    }

    private func forward(_ task: WKURLSchemeTask, url: URL) {
        var request = URLRequest(url: AppConfig.publicBaseURL.appendingPathComponent(url.path))
        request.httpMethod = task.request.httpMethod ?? "GET"
        request.httpBody = task.request.httpBody ?? task.request.httpBodyStream.map(Self.readAll)
        request.setValue(task.request.value(forHTTPHeaderField: "Content-Type") ?? "application/json",
                         forHTTPHeaderField: "Content-Type")
        request.timeoutInterval = 120

        let key = ObjectIdentifier(task)
        let dataTask = URLSession.shared.dataTask(with: request) { [weak self] data, response, error in
            guard let self, self.finish(key) else { return }
            if let error {
                let body = try? JSONSerialization.data(withJSONObject: ["error": error.localizedDescription])
                self.send(task, url: url, status: 502, contentType: "application/json", body: body ?? Data())
                return
            }
            let http = response as? HTTPURLResponse
            self.send(task, url: url, status: http?.statusCode ?? 502,
                      contentType: http?.value(forHTTPHeaderField: "Content-Type") ?? "application/json",
                      body: data ?? Data())
        }
        lock.lock()
        running[key] = dataTask
        lock.unlock()
        dataTask.resume()
    }

    private func respond(_ task: WKURLSchemeTask, url: URL, status: Int, contentType: String, body: Data) {
        let key = ObjectIdentifier(task)
        lock.lock()
        running[key] = nil as URLSessionDataTask?
        lock.unlock()
        guard finish(key) else { return }
        send(task, url: url, status: status, contentType: contentType, body: body)
    }

    /// true, solange WebKit die Anfrage nicht abgebrochen hat (danach darf nicht mehr geantwortet werden).
    private func finish(_ key: ObjectIdentifier) -> Bool {
        lock.lock()
        defer { lock.unlock() }
        return running.removeValue(forKey: key) != nil
    }

    private func send(_ task: WKURLSchemeTask, url: URL, status: Int, contentType: String, body: Data) {
        let headers = ["Content-Type": contentType, "Content-Length": String(body.count), "Cache-Control": "no-cache"]
        guard let response = HTTPURLResponse(url: url, statusCode: status, httpVersion: "HTTP/1.1", headerFields: headers) else {
            task.didFailWithError(URLError(.badServerResponse))
            return
        }
        task.didReceive(response)
        task.didReceive(body)
        task.didFinish()
    }

    private static func readAll(_ stream: InputStream) -> Data {
        var data = Data()
        var buffer = [UInt8](repeating: 0, count: 16 * 1024)
        stream.open()
        defer { stream.close() }
        while stream.hasBytesAvailable {
            let count = stream.read(&buffer, maxLength: buffer.count)
            if count <= 0 { break }
            data.append(buffer, count: count)
        }
        return data
    }
}
