import SwiftUI

@main
struct EndspielgottApp: App {
    var body: some Scene {
        WindowGroup {
            ZStack {
                Color(red: 12 / 255, green: 12 / 255, blue: 14 / 255).ignoresSafeArea()
                GameWebView()
            }
            .preferredColorScheme(.dark)
        }
    }
}
