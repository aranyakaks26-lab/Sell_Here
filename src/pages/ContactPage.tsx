import { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { buildWhatsAppUrl } from '../utils/format';

export function ContactPage() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Sizing & Fit');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [readyUrl, setReadyUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and a brief message.');
      return;
    }
    setError('');
    const composed = `Hello ${STORE_CONFIG.name},\n\nName: ${name.trim()}\nTopic: ${topic}\nMessage: ${message.trim()}`;
    setReadyUrl(buildWhatsAppUrl(composed));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="border-b border-linen pb-8 mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.16em] text-muted mb-2">Get in Touch</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">Visit or Message Us</h1>
        <p className="mt-3 text-base text-charcoal-soft leading-relaxed">
          We are happy to help with garment measurements, fabric questions, custom family orders, or existing shipments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-20 items-start">
        {/* Boutique Details */}
        <div className="space-y-8">
          <div className="space-y-5 text-sm text-charcoal-soft">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-4 h-4 text-gold-dark shrink-0 mt-1" strokeWidth={1.7} />
              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted mb-1">
                  Boutique Address
                </h2>
                <p className="text-charcoal leading-relaxed">{STORE_CONFIG.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="w-4 h-4 text-gold-dark shrink-0 mt-1" strokeWidth={1.7} />
              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted mb-1">
                  Hours
                </h2>
                <p className="text-charcoal">{STORE_CONFIG.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="w-4 h-4 text-gold-dark shrink-0 mt-1" strokeWidth={1.7} />
              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted mb-1">
                  Email
                </h2>
                <a href={`mailto:${STORE_CONFIG.email}`} className="text-charcoal hover:text-gold-dark transition-colors">
                  {STORE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="w-4 h-4 text-gold-dark shrink-0 mt-1" strokeWidth={1.7} />
              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted mb-1">
                  Phone / WhatsApp
                </h2>
                <p className="text-charcoal tabular-nums">{STORE_CONFIG.phoneDisplay}</p>
              </div>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(`Hello ${STORE_CONFIG.name}, I would like to speak with your styling team.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-whatsapp text-ivory px-6 py-3.5 text-sm font-medium hover:opacity-95 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Start a WhatsApp Chat</span>
          </a>
        </div>

        {/* Message Form */}
        <div className="bg-ivory-deep border border-linen p-6 sm:p-9">
          <h2 className="font-serif text-2xl text-charcoal mb-2">Send a Message</h2>
          <p className="text-sm text-muted mb-6">
            Compose your inquiry below to send it directly to our boutique on WhatsApp.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="contactName" className="block text-xs uppercase tracking-[0.12em] text-muted mb-2">
                Your Name *
              </label>
              <input
                id="contactName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3.5 py-3 bg-ivory border border-linen focus:border-charcoal text-sm text-charcoal focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contactTopic" className="block text-xs uppercase tracking-[0.12em] text-muted mb-2">
                Topic
              </label>
              <select
                id="contactTopic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-3 bg-ivory border border-linen focus:border-charcoal text-sm text-charcoal focus:outline-none"
              >
                <option value="Sizing & Fit">Sizing &amp; Fit</option>
                <option value="Order Inquiry">Order Inquiry</option>
                <option value="Festive / Custom Order">Festive / Custom Order</option>
                <option value="Exchange & Care">Exchange &amp; Care</option>
              </select>
            </div>

            <div>
              <label htmlFor="contactMessage" className="block text-xs uppercase tracking-[0.12em] text-muted mb-2">
                Message *
              </label>
              <textarea
                id="contactMessage"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help..."
                className="w-full px-3.5 py-3 bg-ivory border border-linen focus:border-charcoal text-sm text-charcoal focus:outline-none resize-y"
              />
            </div>

            {error && <p className="text-xs text-red-700">{error}</p>}

            <button
              type="submit"
              className="w-full py-3.5 bg-charcoal text-ivory text-sm font-medium tracking-wide hover:bg-charcoal-soft transition-colors"
            >
              Prepare WhatsApp Message
            </button>

            {readyUrl && (
              <div className="pt-3 border-t border-linen">
                <a
                  href={readyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-whatsapp text-ivory text-sm font-medium flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open in WhatsApp</span>
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
