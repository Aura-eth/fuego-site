'use client';

import { FadeInUp } from '@/components/fade-in-up';
import { ShineBorder } from '@/components/shine-border';
import { AnimatedGrid } from '@/components/animated-grid';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <>
      <style jsx>{`
        .flame-divider {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 60px;
          background: linear-gradient(45deg, #D4621A, #E85D04);
          clip-path: polygon(0 100%, 10% 0, 25% 100%, 35% 0, 50% 100%, 65% 0, 80% 100%, 90% 0, 100% 100%);
        }
        
        .ember-glow {
          transition: all 0.4s ease;
        }
        
        .ember-glow:hover {
          box-shadow: 0 0 30px rgba(212, 98, 26, 0.4), 0 0 60px rgba(232, 93, 4, 0.2);
          transform: translateY(-4px);
        }
        
        .hero-content {
          animation: cinematic-entrance 1.2s ease-out;
        }
        
        @keyframes cinematic-entrance {
          from {
            opacity: 0;
            transform: translateY(60px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        .section-alt {
          position: relative;
        }
        
        .gradient-overlay {
          background: linear-gradient(135deg, rgba(15, 15, 15, 0.9), rgba(212, 98, 26, 0.1));
        }
      `}</style>
      
      {/* Hero */}
      <section className="hero">
        <div 
          className="hero-bg"
          style={{ 
            backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(https://source.unsplash.com/1920x1080/?wood%20fired%20restaurant%20kitchen%20flames%20dramatic%20lighting)'
          }}
        >
          <div className="hero-content">
            <FadeInUp delay={0}>
              <div className="hero-subtitle">Modern Latin Fusion</div>
            </FadeInUp>
            <FadeInUp delay={200}>
              <h1 className="hero-title">Fire. Flavor. Fuego.</h1>
            </FadeInUp>
            <FadeInUp delay={400}>
              <p className="hero-desc">
                Modern Latin fusion meets the primal art of wood-fired cooking in the heart of Scottsdale
              </p>
            </FadeInUp>
            <FadeInUp delay={600}>
              <div className="hero-buttons">
                <a href="#contact" className="btn-primary">Reserve Your Table</a>
                <a href="#services" className="btn-outline">View Menu</a>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>
      
      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="stats-inner">
          <FadeInUp delay={0}>
            <div className="stat-item">
              <div className="stat-number">15</div>
              <div className="stat-label">Years Mastery</div>
            </div>
          </FadeInUp>
          <FadeInUp delay={200}>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Wood-Fired</div>
            </div>
          </FadeInUp>
          <FadeInUp delay={400}>
            <div className="stat-item">
              <div className="stat-number">7</div>
              <div className="stat-label">Days a Week</div>
            </div>
          </FadeInUp>
          <FadeInUp delay={600}>
            <div className="stat-item">
              <div className="stat-number">2024</div>
              <div className="stat-label">Est. Scottsdale</div>
            </div>
          </FadeInUp>
        </div>
      </section>
      
      {/* Signature Dishes */}
      <section id="services" className="section">
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header">
              <div className="section-label">Signature Dishes</div>
              <h2 className="section-title">Crafted by Fire, Perfected by Passion</h2>
              <p className="section-desc">Every dish touched by flame, every flavor elevated by fire</p>
            </div>
          </FadeInUp>
          
          <div className="services-grid">
            <FadeInUp delay={0}>
              <div className="service-card ember-glow">
                <h3>Fuego Ribeye</h3>
                <div className="price">$52</div>
                <p>16oz prime cut, chimichurri verde, wood-fired vegetables, crispy yuca</p>
                <ul className="service-features">
                  <li>Prime aged beef</li>
                  <li>House chimichurri</li>
                  <li>Seasonal vegetables</li>
                </ul>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={200}>
              <div className="service-card ember-glow">
                <h3>Pescado a las Brasas</h3>
                <div className="price">$38</div>
                <p>Whole branzino, citrus mojo, plantain puree, charred lime</p>
                <ul className="service-features">
                  <li>Fresh daily catch</li>
                  <li>Traditional mojo sauce</li>
                  <li>Plantain accompaniment</li>
                </ul>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={400}>
              <div className="service-card ember-glow">
                <h3>Cordero Asado</h3>
                <div className="price">$45</div>
                <p>Colorado lamb shoulder, aji amarillo glaze, quinoa risotto, mint oil</p>
                <ul className="service-features">
                  <li>Slow-roasted lamb</li>
                  <li>Peruvian aji glaze</li>
                  <li>Quinoa risotto</li>
                </ul>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>
      
      {/* Experience */}
      <section 
        id="about" 
        className="section section-alt"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 15, 15, 0.95), rgba(15, 15, 15, 0.9)), url(https://source.unsplash.com/1920x1080/?modern%20latin%20restaurant%20interior%20industrial%20design%20exposed%20brick)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <AnimatedGrid 
          numSquares={20} 
          maxOpacity={0.1} 
          duration={3000} 
          color="#D4621A" 
          className="absolute inset-0" 
        />
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header">
              <div className="section-label">The Experience</div>
              <h2 className="section-title">Industrial Steel Meets Latin Soul</h2>
              <p className="section-desc">
                Watch flames dance in our open kitchen while craft cocktails flow and weekend DJs set the mood. This is dining as experience, not just meal.
              </p>
            </div>
          </FadeInUp>
          
          <div className="experience-grid">
            <FadeInUp delay={0}>
              <div className="experience-step">
                <div className="experience-number">01</div>
                <h3 className="experience-title">Open Fire Kitchen</h3>
                <p className="experience-desc">
                  Watch Chef Carlos and his team command the flames in our exhibition kitchen—every dish a performance
                </p>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={200}>
              <div className="experience-step">
                <div className="experience-number">02</div>
                <h3 className="experience-title">Craft Cocktail Program</h3>
                <p className="experience-desc">
                  Mezcal, pisco, and premium spirits mixed with house-made syrups and smoke-infused garnishes
                </p>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={400}>
              <div className="experience-step">
                <div className="experience-number">03</div>
                <h3 className="experience-title">Weekend Energy</h3>
                <p className="experience-desc">
                  Friday and Saturday nights transform with resident DJs—dinner becomes celebration
                </p>
              </div>
            </FadeInUp>
          </div>
        </div>
        <div className="flame-divider"></div>
      </section>
      
      {/* Testimonials */}
      <section id="testimonials" className="section">
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header">
              <div className="section-label">Guest Reviews</div>
              <h2 className="section-title">Igniting Passion, One Dish at a Time</h2>
              <p className="section-desc">What our guests say about the Fuego experience</p>
            </div>
          </FadeInUp>
          
          <div className="testimonials-grid">
            <FadeInUp delay={0}>
              <div className="testimonial-card ember-glow">
                <div className="testimonial-stars">★★★★★</div>
                <blockquote className="testimonial-text">
                  "Chef Carlos has created something truly special. The ribeye was perfection—smoky, tender, unforgettable. The atmosphere is electric."
                </blockquote>
                <div className="testimonial-author">
                  <strong>Sarah M.</strong> · Scottsdale Local
                </div>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={200}>
              <div className="testimonial-card ember-glow">
                <div className="testimonial-stars">★★★★★</div>
                <blockquote className="testimonial-text">
                  "Every Friday night here feels like a celebration. The cocktails are incredible, the music perfect, the food transcendent."
                </blockquote>
                <div className="testimonial-author">
                  <strong>Miguel R.</strong> · Phoenix
                </div>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={400}>
              <div className="testimonial-card ember-glow">
                <div className="testimonial-stars">★★★★★</div>
                <blockquote className="testimonial-text">
                  "Industrial meets warmth in the most beautiful way. This isn't just dinner—it's an experience you'll never forget."
                </blockquote>
                <div className="testimonial-author">
                  <strong>Jennifer L.</strong> · Paradise Valley
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="cta-section">
        <div className="section-inner">
          <FadeInUp delay={0}>
            <ShineBorder
              borderRadius={16}
              borderWidth={2}
              duration={3000}
              color={['#D4621A', '#E85D04']}
              className="p-8 md:p-12 text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#F5F5F5' }}>
                Ready to Feel the Heat?
              </h2>
              <p className="text-lg mb-8 text-gray-300">
                Reserve your table and experience the future of Latin dining in Scottsdale
              </p>
              <div className="hero-buttons">
                <a href="#contact" className="btn-primary">Reserve Now</a>
                <a href="tel:(480)555-3473" className="btn-outline">Call Us</a>
              </div>
            </ShineBorder>
          </FadeInUp>
        </div>
      </section>
      
      {/* Contact */}
      <section 
        id="contact" 
        className="section"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 15, 15, 0.9), rgba(212, 98, 26, 0.05)), url(https://source.unsplash.com/1920x1080/?urban%20restaurant%20dining%20room%20edison%20bulbs%20industrial%20chic)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header">
              <div className="section-label">Reserve Your Table</div>
              <h2 className="section-title">Ready to Feel the Heat?</h2>
              <p className="section-desc">
                Find us in the heart of Scottsdale, where modern meets tradition and every night brings new fire.
              </p>
            </div>
          </FadeInUp>
          
          <div className="contact-section">
            <FadeInUp delay={0}>
              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-label">Location</div>
                  <p>7342 E Shea Blvd<br/>Scottsdale, AZ 85260</p>
                </div>
                
                <div className="contact-item">
                  <div className="contact-label">Phone</div>
                  <a href="tel:(480)555-3473">(480) 555-FIRE</a>
                </div>
                
                <div className="contact-item">
                  <div className="contact-label">Hours</div>
                  <p>
                    Tue-Thu: 5:00 PM - 10:00 PM<br/>
                    Fri-Sat: 5:00 PM - 11:00 PM<br/>
                    Sun: 11:00 AM - 3:00 PM (Brunch)<br/>
                    Mon: Closed
                  </p>
                </div>
                
                <div className="contact-item">
                  <div className="contact-label">Email</div>
                  <a href="mailto:reservations@fuegoaz.com">reservations@fuegoaz.com</a>
                </div>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={200}>
              <form className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" required />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="date">Preferred Date</label>
                    <input type="date" id="date" name="date" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="party-size">Party Size</label>
                  <select id="party-size" name="party-size" required>
                    <option value="">Select party size</option>
                    <option value="2">2 guests</option>
                    <option value="3">3 guests</option>
                    <option value="4">4 guests</option>
                    <option value="5">5 guests</option>
                    <option value="6">6 guests</option>
                    <option value="7+">7+ guests</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Special Requests</label>
                  <textarea id="message" name="message" rows={4} placeholder="Dietary restrictions, special occasions, etc."></textarea>
                </div>
                
                <button type="submit" className="btn-primary">Request Reservation</button>
              </form>
            </FadeInUp>
          </div>
        </div>
      </section>
    </>
  );
}