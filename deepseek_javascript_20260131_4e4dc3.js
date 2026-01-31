// lib/analytics.js
export async function trackEvent(eventName, data) {
  // Track to Google Analytics
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, data);
  }

  // Track to database
  await fetch('/api/analytics/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event: eventName,
      data,
      timestamp: new Date().toISOString(),
      path: window.location.pathname,
    }),
  });
}

// Track donation conversion
export function trackDonation(amount) {
  trackEvent('donation', {
    value: amount,
    currency: 'INR',
  });
}

// Track volunteer signup
export function trackVolunteerSignup() {
  trackEvent('volunteer_signup');
}