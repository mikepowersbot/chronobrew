import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BrandGuidelines() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="font-serif text-2xl font-bold text-primary">
              ChronoBrew
            </span>
            <span className="text-muted-foreground">| Brand Guidelines</span>
          </div>
          <Button variant="ghost" asChild>
            <a href="/">← Back to Site</a>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 max-w-6xl">
        {/* Introduction */}
        <section className="mb-20">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">
            ChronoBrew
          </h1>
          <h2 className="text-2xl md:text-3xl text-primary font-medium mb-8">
            Brand Guidelines
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
            These guidelines define how we present ChronoBrew to the world. Our brand 
            evokes the romance of historical coffee culture with the sophistication of 
            modern design. This document ensures consistency across all touchpoints—from 
            our physical cafés to this website and beyond.
          </p>
        </section>

        {/* Brand Identity */}
        <section className="mb-20">
          <h3 className="font-serif text-3xl font-bold text-foreground mb-8 pb-4 border-b border-border">
            Identity & Positioning
          </h3>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-xl font-semibold text-foreground mb-4">Our Essence</h4>
              <p className="text-muted-foreground leading-relaxed mb-4">
                ChronoBrew is the only café that serves authentic beverages from six 
                distinct historical periods, each with meticulously recreated recipes, 
                atmosphere, and service style. We're part coffee shop, part living museum, 
                part time machine.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every cup is a portal to another era. The Victorian tea, the Prohibition 
                espresso, the cyberpunk nitro brew—they all taste like history.
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold text-foreground mb-4">Brand Promise</h4>
              <p className="text-xl font-serif italic text-primary leading-relaxed">
                "We don't just serve coffee. We serve moments that shaped history."
              </p>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <h5 className="font-bold text-foreground mb-2">Tone of Voice</h5>
                <p className="text-muted-foreground">
                  Sophisticated yet warm. Educational without being pedantic. Playful with 
                  historical references. We speak as knowledgeable hosts who love sharing 
                  our passion. Never stuffy, always respectful of the eras we represent.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h5 className="font-bold text-foreground mb-2">Key Attributes</h5>
                <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Authentic</li>
                  <li>Immersive</li>
                  <li>Educational</li>
                  <li>Nostalgic (but not retro)</li>
                  <li>Premium</li>
                  <li>Playful</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h5 className="font-bold text-foreground mb-2">What We're Not</h5>
                <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                  <li>A theme park attraction</li>
                  <li>A stuffy museum</li>
                  <li>A gimmicky novelty shop</li>
                  <li>A generic third-wave coffee shop</li>
                  <li>Pretentious or exclusive</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Color Palette */}
        <section className="mb-20">
          <h3 className="font-serif text-3xl font-bold text-foreground mb-8 pb-4 border-b border-border">
            Color Palette
          </h3>
          
          <p className="text-muted-foreground mb-8">
            Our colors evoke warmth, history, and sophistication. The palette draws 
            from coffee tones, antique gold, deep navy, and parchment. Together they 
            create an atmosphere that feels both timeless and premium.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Primary */}
            <Card className="overflow-hidden">
              <div 
                className="h-32 border-b border-border" 
                style={{ backgroundColor: "#8B4513" }}
              />
              <CardContent className="pt-4">
                <h4 className="font-bold text-foreground">Primary</h4>
                <p className="text-sm text-muted-foreground font-mono">#8B4513</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Rich coffee brown. Used for main actions, key headlines, and primary UI elements.
                </p>
              </CardContent>
            </Card>

            {/* Secondary */}
            <Card className="overflow-hidden">
              <div 
                className="h-32 border-b border-border" 
                style={{ backgroundColor: "#D4AF37" }}
              />
              <CardContent className="pt-4">
                <h4 className="font-bold text-foreground">Secondary</h4>
                <p className="text-sm text-muted-foreground font-mono">#D4AF37</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Antique gold. Accents, highlights, secondary buttons, and special touches.
                </p>
              </CardContent>
            </Card>

            {/* Accent */}
            <Card className="overflow-hidden">
              <div 
                className="h-32 border-b border-border" 
                style={{ backgroundColor: "#2C3E50" }}
              />
              <CardContent className="pt-4">
                <h4 className="font-bold text-foreground">Accent</h4>
                <p className="text-sm text-muted-foreground font-mono">#2C3E50</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Deep navy. Used sparingly for emphasis, borders, and darker UI elements.
                </p>
              </CardContent>
            </Card>

            {/* Background */}
            <Card className="overflow-hidden">
              <div 
                className="h-32 border-b border-border" 
                style={{ backgroundColor: "#F5E6D3" }}
              />
              <CardContent className="pt-4">
                <h4 className="font-bold text-foreground">Background</h4>
                <p className="text-sm text-muted-foreground font-mono">#F5E6D3</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Warm parchment. The main background color, like aged paper. Creates warmth.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-20">
          <h3 className="font-serif text-3xl font-bold text-foreground mb-8 pb-4 border-b border-border">
            Typography
          </h3>

          <p className="text-muted-foreground mb-8">
            Our typefaces combine classic elegance with modern readability. Playfair Display 
            brings editorial sophistication to headlines, while Inter provides exceptional 
            legibility for body text and interface elements.
          </p>

          <div className="space-y-12">
            {/* Primary Font */}
            <div>
              <h4 className="text-xl font-bold text-foreground mb-6">Primary: Playfair Display</h4>
              <div className="bg-secondary/10 rounded-lg p-8 border border-border">
                <div className="mb-2">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    Hero: 4.5rem / line-height 1.1
                  </span>
                  <p className="font-serif text-[3.5rem] font-bold leading-tight mt-2 text-foreground">
                    Coffee Through Time
                  </p>
                </div>
                <div className="mb-2">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    H1: 3rem / line-height 1.2
                  </span>
                  <p className="font-serif text-3xl font-bold leading-tight mt-2 text-foreground">
                    Brews by Era
                  </p>
                </div>
                <div className="mb-2">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    H2: 2rem / line-height 1.3
                  </span>
                  <p className="font-serif text-2xl font-semibold leading-snug mt-2 text-foreground">
                    The ChronoBrew Promise
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary Font */}
            <div>
              <h4 className="text-xl font-bold text-foreground mb-6">Secondary: Inter</h4>
              <div className="bg-secondary/10 rounded-lg p-8 border border-border">
                <div className="mb-2">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    Body: 1rem / line-height 1.6
                  </span>
                  <p className="font-sans text-lg leading-relaxed mt-2 text-foreground">
                    Every cup tells a story. Sip a Victorian breakfast tea, a 1950s diner 
                    espresso, or a cyberpunk nitro cold brew—all brewed with the same 
                    dedication to perfection, no matter the decade.
                  </p>
                </div>
                <div className="mb-2">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    Caption: 0.875rem / line-height 1.4
                  </span>
                  <p className="font-sans text-sm leading-relaxed mt-2 text-muted-foreground">
                    Located at 221B Baker Street • Open 7 days a week • All eras served
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Component Styles */}
        <section className="mb-20">
          <h3 className="font-serif text-3xl font-bold text-foreground mb-8 pb-4 border-b border-border">
            Component Guidelines
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="text-xl font-bold text-foreground mb-4">Buttons</h4>
              <div className="flex flex-wrap gap-4 p-8 bg-secondary/10 rounded-lg border border-border">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Primary Action
                </Button>
                <Button variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  Secondary
                </Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Outline
                </Button>
                <Button variant="ghost" className="text-primary hover:bg-primary/10">
                  Ghost
                </Button>
              </div>
              <p className="text-muted-foreground mt-4">
                Buttons always use rounded-full (pill) shape for a friendly, approachable feel. 
                Primary buttons in coffee brown (#8B4513). Secondary in antique gold (#D4AF37). 
                Minimum touch target 44×44px.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-bold text-foreground mb-4">Cards</h4>
              <div className="grid md:grid-cols-2 gap-6 p-8 bg-secondary/10 rounded-lg border border-border">
                <Card className="border-border">
                  <CardContent className="pt-6">
                    <h5 className="font-serif text-xl font-bold text-foreground mb-2">Victorian Tea House</h5>
                    <p className="text-muted-foreground">
                      Earl Grey sourced from the original Twinings supplier, delicate finger 
                      sandwiches, and clotted cream scones.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-border">
                  <CardContent className="pt-6">
                    <h5 className="font-serif text-xl font-bold text-foreground mb-2">The Speakeasy</h5>
                    <p className="text-muted-foreground">
                      Rich, dark roast espresso drinks spiked with small-batch bourbon. Jazz 
                      records spin on a vintage victrola.
                    </p>
                  </CardContent>
                </Card>
              </div>
              <p className="text-muted-foreground mt-4">
                Cards have subtle borders and increased padding. They combine with 
                typography hierarchy to create distinct, scannable sections.
              </p>
            </div>
          </div>
        </section>

        {/* Imagery Guidelines */}
        <section className="mb-20">
          <h3 className="font-serif text-3xl font-bold text-foreground mb-8 pb-4 border-b border-border">
            Imagery & Visual Treatment
          </h3>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-xl font-bold text-foreground mb-4">Photography Style</h4>
              <ul className="text-muted-foreground space-y-3 list-disc list-inside">
                <li>
                  Authentic textures: wood grain, ceramic, brass, paper grain, fabric
                </li>
                <li>
                  Warm, directional lighting reminiscent of natural window light or 
                  vintage studio lamps
                </li>
                <li>
                  Period-appropriate props: bone china cups, typewriters, vinyl records, 
                  brass espresso machines
                </li>
                <li>
                  Human subjects styled appropriately for each era; genuine smiles over posed 
                  expressions
                </li>
                <li>
                  Slightly desaturated color palette; avoid overly saturated, modern-looking images
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-foreground mb-4">Iconography</h4>
              <ul className="text-muted-foreground space-y-3 list-disc list-inside">
                <li>Use icons from Lucide for UI elements</li>
                <li>For decorative elements, consider art-deco or baroque-inspired custom icons</li>
                <li>Line weight should be consistent; avoid overly thin icons</li>
                <li>When representing time, use clocks, hourglasses, or pocket watches</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Usage Examples */}
        <section className="mb-20">
          <h3 className="font-serif text-3xl font-bold text-foreground mb-8 pb-4 border-b border-border">
            Application Examples
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <h5 className="font-bold text-foreground mb-3">Business Cards</h5>
                <p className="text-sm text-muted-foreground">
                  3.5"×2" on kraft paper with letterpress. Logo on front, era icons on back. 
                  Contact info in Inter Small Caps.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h5 className="font-bold text-foreground mb-3">Menu Design</h5>
                <p className="text-sm text-muted-foreground">
                  Each era gets its own distinct menu design mimicking period printing styles. 
                  Victorian: ornate borders. Speakeasy: hidden text in cipher.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h5 className="font-bold text-foreground mb-3">Packaging</h5>
                <p className="text-sm text-muted-foreground">
                  Coffee bags in kraft with era-specific stamps. Labels use Playfair Display 
                  and include tasting notes with historical context.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Closing */}
        <section className="text-center py-12 border-t border-border">
          <h3 className="font-serif text-3xl font-bold text-foreground mb-4">
            Questions?
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            For brand usage questions, permissions, or custom assets, contact our 
            brand team at <a href="mailto:brand@chronobrew.com" className="text-primary hover:underline">brand@chronobrew.com</a>.
          </p>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <a href="/">Return to Homepage</a>
          </Button>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 ChronoBrew Ltd. Brand Guidelines v1.0</p>
        </div>
      </footer>
    </div>
  );
}