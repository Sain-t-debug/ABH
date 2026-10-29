import React from 'react';
import { Link } from 'react-router-dom';

const policies = {
  shipping: {
    title: 'Shipping Policy',
    sections: [
      {
        heading: 'Delivery Areas',
        body: 'We currently deliver across Nigeria. International shipping is available on request — please contact us via WhatsApp or email to arrange international orders.',
      },
      {
        heading: 'Delivery Timelines',
        body: 'Lagos delivery: 1–3 business days. Other states in Nigeria: 3–7 business days. Timeline begins after payment verification, not at the time of order placement.',
      },
      {
        heading: 'Shipping Fees',
        body: 'Standard shipping fees apply as displayed at checkout. Free shipping is offered on qualifying orders above the stated threshold. Shipping fees for non-qualifying orders are calculated based on delivery location.',
      },
      {
        heading: 'Order Processing',
        body: 'Orders are processed only after bank-transfer payment has been manually verified by our team. You will receive a confirmation message once your order is confirmed and dispatched.',
      },
      {
        heading: 'Tracking & Support',
        body: 'Once your order is dispatched, you will receive a tracking reference or courier update via the contact details provided at checkout. For shipping queries, contact us at adornebyheeba@gmail.com or via WhatsApp.',
      },
    ],
  },
  returns: {
    title: 'Returns & Exchange Policy',
    sections: [
      {
        heading: 'Our Promise',
        body: 'We take great care in packaging every piece. If your item arrives damaged, defective, or different from what was ordered, we will make it right.',
      },
      {
        heading: 'Eligibility',
        body: 'Return or exchange requests must be made within 48 hours of delivery. Items must be unused, unworn, and in their original packaging with tags intact.',
      },
      {
        heading: 'Non-Returnable Items',
        body: 'Customised or personalised pieces, sale items, and earrings (for hygiene reasons) are non-returnable unless they arrive damaged or defective.',
      },
      {
        heading: 'How to Return',
        body: 'Contact us via WhatsApp or email with your order reference and a photo of the item within 48 hours of delivery. Our team will guide you through the return process.',
      },
      {
        heading: 'Refunds & Exchanges',
        body: 'Approved returns can be exchanged for store credit or an item of equal value. Cash refunds are processed within 5–7 business days of receiving the returned item.',
      },
    ],
  },
  care: {
    title: 'Jewelry Care Guide',
    sections: [
      {
        heading: 'General Care',
        body: 'Store each piece separately in a soft pouch or jewelry box to avoid scratches. Keep jewelry away from extreme heat, moisture, and chemicals including perfume, lotion, and cleaning agents.',
      },
      {
        heading: 'Gold-Plated Pieces',
        body: 'Remove before swimming, bathing, or exercising. Clean gently with a soft, dry cloth after wearing. Avoid abrasive cleaning materials. Proper care can significantly extend the life of the plating.',
      },
      {
        heading: 'Sterling Silver',
        body: 'Sterling silver may tarnish over time with exposure to air and moisture. Store in an airtight bag when not in use and polish regularly with a silver cloth.',
      },
      {
        heading: 'Gemstones & Crystals',
        body: 'Avoid soaking gemstone pieces in water. Wipe with a slightly damp cloth and dry immediately. Some gemstones are sensitive to chemicals and direct sunlight.',
      },
      {
        heading: 'When to Remove Your Jewelry',
        body: 'Always remove jewelry before swimming, showering, exercising, sleeping, or applying beauty products. This simple habit will keep your pieces looking beautiful for longer.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We collect information you provide when creating an account or placing an order: name, email address, phone number, delivery address, and order details. We do not collect or store payment card details.',
      },
      {
        heading: 'How We Use Your Information',
        body: 'Your information is used to process and fulfil orders, communicate order updates, and respond to customer enquiries. We do not sell or share your personal data with third parties for marketing purposes.',
      },
      {
        heading: 'Data Security',
        body: 'We use industry-standard security measures to protect your personal information. Passwords are securely hashed and never stored in plain text.',
      },
      {
        heading: 'Cookies',
        body: 'Our website uses cookies to maintain your session and improve your browsing experience. You can disable cookies in your browser settings, but some features may not function correctly.',
      },
      {
        heading: 'Your Rights',
        body: 'You have the right to access, correct, or request deletion of your personal data. Contact us at adornebyheeba@gmail.com for any privacy-related requests.',
      },
      {
        heading: 'Contact',
        body: 'For privacy concerns or data requests, email us at adornebyheeba@gmail.com. We will respond within 5 business days.',
      },
    ],
  },
  payment: {
    title: 'Payment Guide',
    sections: [
      {
        heading: 'How Payment Works',
        body: 'Adorne By Heeba operates on a manual bank-transfer payment model. We do not process card payments, online payments, or use any automated payment gateway. All transactions are completed via bank transfer.',
      },
      {
        heading: 'Payment Steps',
        body: '1. Add items to your cart and proceed to checkout.\n2. Fill in your delivery details and place your order.\n3. You will receive your unique order reference and our bank account details on the confirmation page.\n4. Transfer the exact order total (including shipping) to the provided bank account.\n5. Send your order reference and proof of transfer to our WhatsApp or email.',
      },
      {
        heading: 'Payment Verification',
        body: 'Our team manually verifies all payments. This usually takes 1–4 hours during business hours (Monday–Saturday, 9am–6pm WAT). You will receive a confirmation once payment is verified and your order is confirmed.',
      },
      {
        heading: 'Important Notes',
        body: 'Always use your order reference as the transfer description or narration. Do not send partial payments. Transfers received without a reference may experience delays in processing.',
      },
      {
        heading: 'Order Cancellation',
        body: 'Unverified orders (no payment received within 48 hours) may be automatically cancelled. If your payment was made but not yet verified, contact us immediately with your proof of payment.',
      },
    ],
  },
};

export default function PolicyPage({ page }) {
  const content = policies[page];

  if (!content) {
    return (
      <div className="min-h-screen bg-[#F7EBDD] flex items-center justify-center">
        <p className="text-[#5A3517]">Policy page not found.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#F7EBDD] min-h-screen">
      {/* Header */}
      <div className="bg-[#5A3517] text-white py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#F3CD97] text-xs tracking-[0.3em] uppercase mb-3">Adorne By Heeba</p>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold">{content.title}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl border border-[#DCC8A9] shadow-sm p-8 md:p-12 space-y-10">
          {content.sections.map((section, i) => (
            <div key={i}>
              <h2 className="font-serif text-xl text-[#5A3517] mb-3">{section.heading}</h2>
              <div className="text-[#5A3517]/80 text-sm leading-relaxed whitespace-pre-line border-l-2 border-[#F3CD97] pl-4">
                {section.body}
              </div>
            </div>
          ))}
        </div>

        {/* Back link */}
        <div className="text-center mt-10">
          <Link to="/" className="text-[#E98B50] hover:text-[#5A3517] transition-colors text-sm font-medium">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

