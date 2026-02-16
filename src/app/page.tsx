import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/95">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="font-serif text-2xl font-bold text-primary">
              ChronoBrew
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/70">
            <a href="#era-menu" className="hover:text-primary transition-colors">
              Our Eras
            </a>
            <a href="#story" className="hover:text-primary transition-colors">
              The Story
            </a>
            <a href="#testimonials" className="hover:text-primary transition-colors">
              Reviews
            </a>
            <a href="#visit" className="hover:text-primary transition-colors">
              Visit Us
            </a>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Order Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 md:py-32 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-secondary font-semibold tracking-wider uppercase mb-4">
            est. 1924 • Still Brewing Across Time
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-foreground mb-6">
            Coffee Through{" "}
            <span className="text-primary italic">Time</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Every cup tells a story. Sip a Victorian breakfast tea, a 1950s diner 
            espresso, or a cyberpunk nitro cold brew—all brewed with the same 
            dedication to perfection, no matter the decade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6"
            >
              Explore Our Menu
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary text-primary hover:bg-primary/10 text-lg px-8 py-6"
            >
              Book a Time Slot
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Eras */}
      <section id="era-menu" className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Brews by Era
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We've painstakingly recreated the authentic recipes, atmospheres, and 
            experiences from six distinct periods in history.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Victorian Era */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-border">
            <CardContent className="p-6">
              <div className="h-48 bg-secondary/20 rounded-lg mb-4 flex items-center justify-center">
                <span className="font-serif text-6xl">🫖</span>
              </div>
              <span className="text-secondary text-sm font-semibold uppercase tracking-wide">
                1840—1900
              </span>
              <h3 className="font-serif text-2xl font-bold text-foreground mt-2 mb-3">
                Victorian Tea House
              </h3>
              <p className="text-muted-foreground mb-4">
                Earl Grey sourced from the original Twinings supplier, delicate 
                finger sandwiches, and clotted cream scones served on bone china. 
                Our baristas wear period-appropriate waistcoats and address you as 
                "madam" or "sir."
              </p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-primary text-lg">$18—$32</span>
                <Button variant="ghost" className="text-primary hover:text-primary/80">
                  View Menu →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Roaring Twenties */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-border">
            <CardContent className="p-6">
              <div className="h-48 bg-accent/10 rounded-lg mb-4 flex items-center justify-center">
                <span className="font-serif text-6xl">🥃</span>
              </div>
              <span className="text-accent text-sm font-semibold uppercase tracking-wide">
                1920—1929
              </span>
              <h3 className="font-serif text-2xl font-bold text-foreground mt-2 mb-3">
                The Speakeasy
              </h3>
              <p className="text-muted-foreground mb-4">
                Rich, dark roast espresso drinks spiked with small-batch bourbon. 
                jazz records spin on a vintage victrola, and隐蔽的入口需要暗语才能进入. 
                Try the "Gatsby"—our signature affogato with whiskey caramel.
              </p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-primary text-lg">$14—$28</span>
                <Button variant="ghost" className="text-primary hover:text-primary/80">
                  View Menu →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 1950s Diner */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-border">
            <CardContent className="p-6">
              <div className="h-48 bg-secondary/10 rounded-lg mb-4 flex items-center justify-center">
                <span className="font-serif text-6xl">☕</span>
              </div>
              <span className="text-secondary text-sm font-semibold uppercase tracking-wide">
                1950—1959
              </span>
              <h3 className="font-serif text-2xl font-bold text-foreground mt-2 mb-3">
                The Atomic Cafe
              </h3>
              <p className="text-muted-foreground mb-4">
                Mid-century modern design meets coffee culture. Experience a 
                classic americano in a Formica-covered booth while sock hops play 
                on the jukebox. Our blue plate special includes eggs, toast, 
                and a bottomless cup of our signature blend.
              </p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-primary text-lg">$8—$16</span>
                <Button variant="ghost" className="text-primary hover:text-primary/80">
                  View Menu →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 1970s Counterculture */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-border">
            <CardContent className="p-6">
              <div className="h-48 bg-primary/5 rounded-lg mb-4 flex items-center justify-center">
                <span className="font-serif text-6xl">🌿</span>
              </div>
              <span className="text-primary text-sm font-semibold uppercase tracking-wide">
                1967—1979
              </span>
              <h3 className="font-serif text-2xl font-bold text-foreground mt-2 mb-3">
                The Communi-Tea
              </h3>
              <p className="text-muted-foreground mb-4">
                Psychedelic vibes meet intentional java. Organic, fair-trade beans 
                roasted in a wood-fired drum, served on macramé coasters. Our 
                "Peace Pipe" is a giant shared pot of spiced chai meant for the 
                whole table.
              </p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-primary text-lg">$6—$12</span>
                <Button variant="ghost" className="text-primary hover:text-primary/80">
                  View Menu →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Cyberpunk Future */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-border">
            <CardContent className="p-6">
              <div className="h-48 bg-foreground/5 rounded-lg mb-4 flex items-center justify-center">
                <span className="font-serif text-6xl">⚡</span>
              </div>
              <span className="text-foreground text-sm font-semibold uppercase tracking-wide">
                2089—Present(ish)
              </span>
              <h3 className="font-serif text-2xl font-bold text-foreground mt-2 mb-3">
                The Neon Node
              </h3>
              <p className="text-muted-foreground mb-4">
                Nitro cold brew served in glowing test tubes, AI-personalized 
                coffee blends, and holographic latte art. The walls are alive with 
                data streams. Our baristas are androids with an encyclopedic 
                knowledge of coffee chemistry.
              </p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-primary text-lg">$10—$22</span>
                <Button variant="ghost" className="text-primary hover:text-primary/80">
                  View Menu →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Medieval Monk */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-border">
            <CardContent className="p-6">
              <div className="h-48 bg-secondary/15 rounded-lg mb-4 flex items-center justify-center">
                <span className="font-serif text-6xl">⚗️</span>
              </div>
              <span className="text-secondary text-sm font-semibold uppercase tracking-wide">
                1200—1400
              </span>
              <h3 className="font-serif text-2xl font-bold text-foreground mt-2 mb-3">
                The Scriptorium
              </h3>
              <p className="text-muted-foreground mb-4">
                Coffee brewed in a replica 13th-century alembic, served in handmade 
                ceramic vessels. The original "monk's brew" — dark,strong, and 
                intended to keep scholars awake through long nights of 
                manuscript copying.
              </p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-primary text-lg">$12—$20</span>
                <Button variant="ghost" className="text-primary hover:text-primary/80">
                  View Menu →
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="bg-accent text-accent-foreground py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">
              The ChronoBrew Promise
            </h2>
            <div className="space-y-6 text-xl leading-relaxed">
              <p>
                It began in 1924, when our founder, Eleanor Chronos, discovered 
                a broken pocket watch in her grandmother's attic. That watch 
                didn't just tell time—it could bend it. Eleanor realized she could 
                bring back the best of each era, not as nostalgia, but as living, 
                breathing experiences.
              </p>
              <p>
                Today, ChronoBrew stands as the world's only cross-temporal café. 
                Our baristas train for years to master period-accurate techniques, 
                from Victorian tea ceremonies to futuristic molecular mixology. We 
                source beans and blends from historical plantations, recreate 
                long-lost recipes, and bring the atmosphere of each decade to life 
                with obsessive attention to detail.
              </p>
              <p className="font-serif text-2xl italic mt-12">
                "We don't just serve coffee. We serve moments that shaped history."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            From Our Patrons
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    SM
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">Sarah Mitchell</p>
                  <p className="text-sm text-muted-foreground">History Professor, Oxford</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                "As someone who studies Victorian social history, I was absolutely 
                blown away by the authenticity. The tea service is precisely as it 
                would have been in 1885, down to the milk-first controversy. 
                ChronoBrew isn't a gimmick—it's a time machine."
              </p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-secondary/20 text-foreground">
                    JK
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">James Kerr</p>
                  <p className="text-sm text-muted-foreground">Software Engineer, SF</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                "The Cyberpunk Node feels like it's from a William Gibson novel. 
                The nitro brew with glowing electrolytes is everything I didn't 
                know I needed. I've been coming weekly for two years and it never 
                gets old."
              </p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-accent/20 text-accent-foreground">
                    EP
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">Elena Petrova</p>
                  <p className="text-sm text-muted-foreground">Food Critic, Moscow Times</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                "I've reviewed hundreds of cafés worldwide. ChronoBrew is 
                genuinely unique—the only place where you can experience the full 
                evolution of coffee culture in one visit. The 1950s diner 
                americano tastes exactly like my grandmother used to make."
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final CTA */}
      <section id="visit" className="bg-foreground text-background py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            Ready for Time Travel?
          </h2>
          <p className="text-xl max-w-2xl mx-auto mb-12 opacity-90">
            Each era has limited seating. Book your time slot now and secure your 
            place in history.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6"
            >
              Reserve Your Era
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-background text-background hover:bg-background/10 text-lg px-8 py-6"
            >
              Download Full Menu
            </Button>
          </div>
          <p className="mt-8 text-sm opacity-75">
            Located at 221B Baker Street • Open 7 days a week • All eras served
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div>
              <h3 className="font-serif text-xl font-bold text-primary mb-4">
                ChronoBrew
              </h3>
              <p className="text-muted-foreground text-sm">
                Coffee Through Time est. 1924
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Visit</h4>
              <p className="text-muted-foreground text-sm">
                221B Baker Street<br />
                London, NW1 6XE<br />
                Daily 6AM - Midnight
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Eras</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Victorian (1840-1900)</li>
                <li>The Speakeasy (1920-1929)</li>
                <li>Atomic Cafe (1950-1959)</li>
                <li>Communi-Tea (1967-1979)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Instagram</a></li>
                <li><a href="#" className="hover:text-primary">Twitter</a></li>
                <li><a href="#" className="hover:text-primary">Newsletter</a></li>
                <li><a href="#" className="hover:text-primary">Careers</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2024 ChronoBrew Ltd. All eras reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
