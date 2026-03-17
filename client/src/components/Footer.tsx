/**
 * Cap News Network - Footer Component
 * Design: Sleek Dark Newsroom Aesthetic
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary border-t border-border mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-bold text-lg mb-2">Cap News Network</h3>
            <p className="text-muted-foreground text-sm">
              The most trusted source for inside jokes and group chat investigations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="/blog" className="hover:text-primary transition-colors">Stories</a></li>
              <li><a href="/about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="/submit" className="hover:text-primary transition-colors">Submit</a></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold mb-4">About This Site</h4>
            <p className="text-muted-foreground text-sm">
              A parody news site for friends. All stories are fictional and for entertainment purposes only.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Cap News Network. All rights reserved.</p>
          <p>Built with ❤️ for friends</p>
        </div>
      </div>
    </footer>
  );
}
