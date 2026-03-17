/**
 * Cap News Network - About Page
 * Design: Sleek Dark Newsroom Aesthetic
 */

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-secondary py-8 md:py-12 border-b border-border">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">About Cap News Network</h1>
            <p className="text-muted-foreground">The most trusted source for inside jokes and group chat investigations.</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            {/* Mission */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-foreground mb-4 leading-relaxed">
                Cap News Network is dedicated to bringing you the most important stories from your friend group. We investigate the mysteries that matter: Where is Allen? What happened to the pizza? Why does Brian keep going to the fridge at 2 AM?
              </p>
              <p className="text-foreground leading-relaxed">
                Our mission is to document the absurdities of group chat life with journalistic integrity and a healthy sense of humor.
              </p>
            </div>

            {/* How It Works */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">How It Works</h2>
              <div className="space-y-6">
                <div className="bg-secondary rounded-lg p-6">
                  <h3 className="font-bold mb-2">1. Submit Your Story</h3>
                  <p className="text-muted-foreground">
                    Have a story about your friends? Submit it through our submission form. Include a headline, the story details, and any relevant tags.
                  </p>
                </div>
                <div className="bg-secondary rounded-lg p-6">
                  <h3 className="font-bold mb-2">2. Editorial Review</h3>
                  <p className="text-muted-foreground">
                    Our editorial team reviews all submissions to ensure they meet our standards for humor, accuracy, and group chat authenticity.
                  </p>
                </div>
                <div className="bg-secondary rounded-lg p-6">
                  <h3 className="font-bold mb-2">3. Publication</h3>
                  <p className="text-muted-foreground">
                    Once approved, your story is published to the world. It will be tagged, categorized, and featured in our news feeds.
                  </p>
                </div>
              </div>
            </div>

            {/* Story Categories */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Story Categories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-secondary rounded-lg p-4">
                  <span className="breaking-badge mb-2 inline-block">BREAKING</span>
                  <p className="text-muted-foreground text-sm">
                    Urgent news that demands immediate attention from the group.
                  </p>
                </div>
                <div className="bg-secondary rounded-lg p-4">
                  <span className="investigation-badge mb-2 inline-block">INVESTIGATION</span>
                  <p className="text-muted-foreground text-sm">
                    Ongoing investigations into group mysteries and suspicious activities.
                  </p>
                </div>
                <div className="bg-secondary rounded-lg p-4">
                  <span className="confirmed-badge mb-2 inline-block">CONFIRMED</span>
                  <p className="text-muted-foreground text-sm">
                    Stories that have been verified and confirmed by multiple witnesses.
                  </p>
                </div>
                <div className="bg-secondary rounded-lg p-4">
                  <span className="cap-badge mb-2 inline-block">CAP</span>
                  <p className="text-muted-foreground text-sm">
                    Stories that are likely exaggerations or fabrications (but funny anyway).
                  </p>
                </div>
              </div>
            </div>

            {/* Team */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Our Team</h2>
              <p className="text-foreground mb-6 leading-relaxed">
                Cap News Network is run by a dedicated team of journalists, editors, and group chat enthusiasts. We work tirelessly to bring you the stories that matter most.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {['Sarah Chen', 'Marcus Johnson', 'Alex Rivera', 'Jordan Lee'].map((name) => (
                  <div key={name} className="bg-secondary rounded-lg p-6 text-center">
                    <div className="w-12 h-12 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-primary-foreground font-bold">{name.charAt(0)}</span>
                    </div>
                    <h3 className="font-bold mb-2">{name}</h3>
                    <p className="text-muted-foreground text-sm">Contributing Writer</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-secondary/50 border border-border rounded-lg p-6">
              <h3 className="font-bold mb-2">Disclaimer</h3>
              <p className="text-muted-foreground text-sm">
                Cap News Network is a parody news site created for entertainment purposes. All stories are fictional and any resemblance to real events is purely coincidental. We do not claim to be a legitimate news organization. This site is intended for friends to laugh at each other in good fun.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
