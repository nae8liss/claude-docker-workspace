export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">AI Interactive Stories</h1>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Experience AI-Powered Interactive Romance
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Immerse yourself in personalized stories that adapt to your choices.
              Compatible with Claude, ChatGPT, Notion AI, and local AI models.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Browse Stories
              </button>
              <button className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-accent transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16 bg-muted/50">
          <h3 className="text-3xl font-bold text-center mb-12">Why Choose Our Stories?</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-6 bg-card rounded-lg border">
              <h4 className="text-xl font-semibold mb-3">AI-Powered Narratives</h4>
              <p className="text-muted-foreground">
                Stories that adapt to your choices and preferences, creating a unique experience every time.
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg border">
              <h4 className="text-xl font-semibold mb-3">Multi-Platform</h4>
              <p className="text-muted-foreground">
                Works seamlessly with Claude, ChatGPT, Notion AI, or your favorite local AI model.
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg border">
              <h4 className="text-xl font-semibold mb-3">Rich Romance</h4>
              <p className="text-muted-foreground">
                Deep character development and engaging romantic storylines that evolve with your interactions.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t mt-auto">
        <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
          <p>&copy; 2025 AI Interactive Stories. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
