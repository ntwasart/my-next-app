// app/about/page.tsx
export default function AboutPage() {
    return (
        <main className="min-h-screen p-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
                    <div className="text-center mb-8">
                        <div className="text-6xl mb-4">ℹ️</div>
                        <h1 className="text-4xl font-bold text-white mb-2">About Us</h1>
                        <p className="text-white/80">Learn more about our application</p>
                    </div>

                    <div className="space-y-6 text-white/90">
                        <div className="bg-white/5 rounded-lg p-6">
                            <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
                            <p className="leading-relaxed">
                                To provide a simple and efficient patient management system that helps healthcare 
                                professionals organize patient data effectively.
                            </p>
                        </div>

                        <div className="bg-white/5 rounded-lg p-6">
                            <h2 className="text-2xl font-semibold mb-3">Features</h2>
                            <ul className="list-disc list-inside space-y-2">
                                <li>Patient record management</li>
                                <li>Task organization with todo list</li>
                                <li>Modern and responsive design</li>
                                <li>Easy to use interface</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}