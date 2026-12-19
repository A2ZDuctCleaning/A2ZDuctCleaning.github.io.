
document.addEventListener('DOMContentLoaded', () => {
  const f = document.getElementById('bookingForm');
  if (!f) return;

  const d = f.querySelector('[name="date"]');
  d.min = new Date().toISOString().slice(0, 10);

  f.addEventListener('submit', async (e) => {
    e.preventDefault();

    const s = document.getElementById('formStatus');
    const v = Object.fromEntries(new FormData(f).entries());

    if (!v.consent) {
      s.textContent = 'Please accept request-processing consent.';
      return;
    }

    const c = window.A2Z_CONFIG || {};

    if (!c.supabaseUrl || !c.supabaseAnonKey || !window.supabase) {
      s.textContent = 'Booking system is not configured yet.';
      return;
    }

    const booking = {
      name: v.name.trim(),
      phone: v.phone.trim(),
      email: v.email.trim(),
      postal_code: v.postal.trim().toUpperCase(),
      city: v.city.trim(),
      service: v.service,
      property_type: v.property,
      preferred_date: v.date,
      preferred_time: v.time,
      notes: v.notes || null,
      consent: true
    };

    const button = f.querySelector('button[type="submit"], button.cta');
    button.disabled = true;
    s.textContent = 'Submitting your request...';

    try {
      const db = window.supabase.createClient(
        c.supabaseUrl,
        c.supabaseAnonKey
      );

      const { error } = await db
        .from('booking_requests')
        .insert([booking]);

      if (error) throw error;

      s.textContent = 'Request received! A2Z will contact you to confirm.';
      f.reset();
      d.min = new Date().toISOString().slice(0, 10);

    } catch (err) {
  console.error('Booking submission error:', err);
  s.textContent = 'Booking error: ' + (err.message || 'Unknown error');
} finally {
      button.disabled = false;
    }
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
