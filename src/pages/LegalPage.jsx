import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import { AuroraInnerHero } from '../components/MotionPrimitives';

const LAST_UPDATED = '14 December 2026';

function LegalLayout({ breadcrumb, title, lede, sections }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
      className="legal-page"
    >
      <AuroraInnerHero>
        <div className="inner-hero-container legal-hero-inner">
          <div className="inner-breadcrumb">
            <NavLink to="/">Home</NavLink>
            <span>/</span>
            <span>{breadcrumb}</span>
          </div>
          <h1 className="inner-hero-title">{title}</h1>
          <p className="inner-hero-sub">{lede}</p>
          <p className="legal-updated">Last updated: {LAST_UPDATED}</p>
        </div>
      </AuroraInnerHero>

      <article className="legal-body container-1460">
        <div className="legal-toc" aria-label="On this page">
          {sections.map((section, index) => (
            <a key={section.id} href={`#${section.id}`}>
              {index + 1}. {section.heading}
            </a>
          ))}
        </div>

        <div className="legal-sections">
          {sections.map((section, index) => (
            <motion.section
              key={section.id}
              id={section.id}
              className="legal-section"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.24) }}
            >
              <h2>
                <span>{String(index + 1).padStart(2, '0')}</span> {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </motion.section>
          ))}

          <div className="legal-contact-card">
            <h3>Questions about this page?</h3>
            <p>
              Reach the {COMPANY_INFO.name} desk in Karunagappally — we usually reply within one
              business day.
            </p>
            <div className="legal-contact-links">
              <a href={`mailto:${COMPANY_INFO.email}`}>
                <Mail size={15} /> {COMPANY_INFO.email}
              </a>
              <a href={COMPANY_INFO.primaryPhoneHref}>
                <Phone size={15} /> {COMPANY_INFO.primaryPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  );
}

const PRIVACY_SECTIONS = [
  {
    id: 'who-we-are',
    heading: 'Who we are',
    paragraphs: [
      `${COMPANY_INFO.name} is a retail and bulk supplier of bespoke bedroom systems, architectural staircases and designer partitions established in ${COMPANY_INFO.established} at ${COMPANY_INFO.location}.`,
      'This policy explains how we handle the information you share through our website forms, catalog requests, phone calls and WhatsApp conversations.',
    ],
  },
  {
    id: 'information-you-provide',
    heading: 'Information you give us',
    paragraphs: ['When you submit a quote, contact, service or catalog form we collect only what the form asks for:'],
    list: [
      'Your name or business name',
      'Phone / WhatsApp number',
      'Email address',
      'Delivery city or district',
      'Product line, order category, estimated quantity and any notes you add',
      'The shortlisted furniture models you attach to a quote request',
    ],
  },
  {
    id: 'automatic-information',
    heading: 'Information collected automatically',
    paragraphs: [
      'Our web host records standard access logs (IP address, browser type, requested page, timestamp) for security and troubleshooting. Our form endpoint uses your IP address briefly to rate-limit repeated submissions and prevent spam.',
      'If website analytics is enabled via configuration, aggregated usage statistics (pages viewed, button and link clicks such as “Get Quote” or WhatsApp) are collected through Google Analytics 4. Analytics cookies are only set when a measurement ID is configured by the site owner.',
    ],
  },
  {
    id: 'how-we-use-it',
    heading: 'How we use your information',
    paragraphs: ['We use your details to:'],
    list: [
      'Prepare and send retail or bulk quotations and dimension sheets',
      'Send the wholesale catalog you requested',
      'Arrange delivery, installation, service and warranty support',
      'Reply to enquiries by phone, WhatsApp or email',
      'Prevent spam and misuse of our forms',
      'Measure which pages and calls-to-action are useful (aggregate analytics only)',
    ],
  },
  {
    id: 'sharing',
    heading: 'Who we share it with',
    paragraphs: [
      'We do not sell your personal information. Details may be processed by service providers who help us operate the website and respond to you — for example our hosting provider, our email/SMTP provider for sending your enquiry and confirmation copy, and Google Maps when the contact page map loads or you open directions.',
      'If you contact us through WhatsApp, that conversation is governed by WhatsApp’s own privacy terms.',
    ],
  },
  {
    id: 'cookies',
    heading: 'Cookies & local storage',
    paragraphs: [
      'The site stores a draft of your quote form in your browser’s local storage so your entries are not lost if you refresh. You can clear it at any time by clearing site data in your browser.',
      'Apart from the optional analytics described above, we do not set advertising cookies.',
    ],
  },
  {
    id: 'retention',
    heading: 'How long we keep it',
    paragraphs: [
      'Quote and order enquiries are kept for up to 24 months unless a longer period is required for warranty, accounting or legal reasons. Rate-limit records expire within minutes. Analytics data is retained according to the configured Google Analytics retention settings.',
    ],
  },
  {
    id: 'your-choices',
    heading: 'Your choices and rights',
    paragraphs: [
      `You can ask us to access, correct or delete the personal information we hold about you, or withdraw consent to further contact, by emailing ${COMPANY_INFO.email} or calling ${COMPANY_INFO.primaryPhoneDisplay}. We may need to verify your identity before acting on a request.`,
    ],
  },
  {
    id: 'security',
    heading: 'Security',
    paragraphs: [
      'We use HTTPS, validate and sanitise form submissions, restrict access to enquiry inboxes and keep our software up to date. No method of transmission over the internet is completely secure, so please avoid sending sensitive documents through the website forms.',
    ],
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    paragraphs: [
      'We may update this policy when our services or legal obligations change. The “last updated” date at the top of this page shows when it was last revised.',
    ],
  },
];

const TERMS_SECTIONS = [
  {
    id: 'website-use',
    heading: 'Using this website',
    paragraphs: [
      'This website presents furniture models, indicative specifications, bulk supply tiers and contact options for Palappallil Agencies. By browsing the site or submitting an enquiry you agree to these terms.',
      'Product dimensions, renders, elevation diagrams and finish swatches are illustrative. Natural timber grain, shade and upholstery can vary slightly between batches.',
    ],
  },
  {
    id: 'quotes',
    heading: 'Quotes and pricing',
    paragraphs: [
      'Every website quote is an invitation to enquire, not a confirmed order. Final pricing is confirmed in a written quotation from our sales desk based on model, size, finish, quantity and delivery location.',
      'Bulk tier rates apply to qualifying quantities and may be revised if the order mix or volume changes. Taxes, freight and installation charges are shown separately where applicable.',
    ],
  },
  {
    id: 'orders',
    heading: 'Orders and confirmation',
    paragraphs: [
      'An order is confirmed only after we acknowledge it in writing and receive the agreed advance. Minimum order quantities for wholesale rates follow the current price list (typically 5+ dining sets or 10+ wardrobe/dressing units).',
      'Customised dimensions, finishes and bulk fabrication batches cannot be altered or cancelled once production begins.',
    ],
  },
  {
    id: 'payment',
    heading: 'Payment and invoices',
    paragraphs: [
      'Payment terms, accepted methods and tax details are set out in the written quotation and invoice. Goods remain the property of Palappallil Agencies until paid for in full.',
    ],
  },
  {
    id: 'lead-time',
    heading: 'Lead time and dispatch',
    paragraphs: [
      'Indicative dispatch windows are shown on each product page and bulk tier — commonly 7–12 days for home orders and 14–21 days for builder and bulk batches. These are estimates and may shift due to material availability, weather, transport disruption or force majeure events. We will notify you of any material delay.',
    ],
  },
  {
    id: 'delivery',
    heading: 'Delivery, inspection and risk',
    paragraphs: [
      'Delivery dates and unloading arrangements are agreed per order. Please inspect cartons at handover and note any visible transit damage on the delivery receipt. Report damage or shortages within 48 hours so we can raise a claim with the transporter.',
    ],
  },
  {
    id: 'warranty',
    heading: 'Warranty',
    paragraphs: [
      'Warranty cover is stated per product — for example 5-year track and core or hinge and laminate cover. It applies to manufacturing defects in normal domestic or commercial use.',
      'Warranty excludes misuse, overload, unauthorized repairs, water ingress from plumbing leaks, improper cleaning, and normal wear and tear. Keep your invoice as proof of purchase.',
    ],
  },
  {
    id: 'returns',
    heading: 'Returns and cancellations',
    paragraphs: [
      'Standard stocked retail items may be exchanged in unused condition with original packaging within the window stated on your invoice, subject to a restocking charge. Custom-built, custom-finished and bulk project items are non-returnable unless defective.',
    ],
  },
  {
    id: 'intellectual-property',
    heading: 'Intellectual property',
    paragraphs: [
      'The Palappallil Agencies name, logo, product descriptions, elevation drawings and website design belong to us and may not be copied or reused for commercial purposes without written permission.',
    ],
  },
  {
    id: 'liability',
    heading: 'Limitation of liability',
    paragraphs: [
      'To the extent permitted by law, our liability for any claim is limited to the value of the affected order. We are not liable for indirect or consequential losses.',
    ],
  },
  {
    id: 'governing-law',
    heading: 'Governing law',
    paragraphs: [
      'These terms are governed by the laws of India. Courts in Kollam, Kerala have exclusive jurisdiction over disputes arising from use of this website or supply of goods.',
    ],
  },
];

export function PrivacyPage() {
  return (
    <LegalLayout
      breadcrumb="Privacy Policy"
      title="Privacy Policy"
      lede="What we collect when you request a furniture quote or catalog, and how we protect it."
      sections={PRIVACY_SECTIONS}
    />
  );
}

export function TermsPage() {
  return (
    <LegalLayout
      breadcrumb="Terms of Use"
      title="Terms of Use & Supply"
      lede="How quotes, orders, delivery and warranty work for retail and bulk furniture supply."
      sections={TERMS_SECTIONS}
    />
  );
}
