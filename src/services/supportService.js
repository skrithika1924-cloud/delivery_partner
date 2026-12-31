const RECEIVER_EMAIL = 'oxroprivateltd2026@gmail.com';
const WEB3FORMS_ACCESS_KEY = import.meta.env?.VITE_WEB3FORMS_KEY || '';
const CONTACT_WEBHOOK_URL = import.meta.env?.VITE_CONTACT_WEBHOOK_URL || '';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECEIVER_EMAIL}`;
const SUBMISSIONS_STORAGE_KEY = 'oxro_contact_submissions';

function saveSubmissionLocally(entry) {
  try {
    const existing = JSON.parse(localStorage.getItem(SUBMISSIONS_STORAGE_KEY) || '[]');
    existing.unshift(entry);
    localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(existing.slice(0, 50)));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildMailtoFallback(payload) {
  const subject = encodeURIComponent(
    payload.subject || `OXRO Rider Inquiry from ${payload.name || 'Visitor'}`
  );
  const body = encodeURIComponent(
    [
      `Name: ${payload.name || '-'}`,
      `Email: ${payload.email || '-'}`,
      `Mobile Number: ${payload.phone || '-'}`,
      `City: ${payload.city || '-'}`,
      '',
      `Message:`,
      payload.message || '-',
    ].join('\n')
  );
  return `mailto:${RECEIVER_EMAIL}?subject=${subject}&body=${body}`;
}

export const supportService = {
  getSavedSubmissions() {
    try {
      return JSON.parse(localStorage.getItem(SUBMISSIONS_STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  },

  async submitContactForm(payload) {
    const record = {
      referenceId: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toISOString(),
      recipientEmail: RECEIVER_EMAIL,
      ...payload,
    };

    saveSubmissionLocally(record);

    // 1. Custom Google Apps Script / Backend Webhook (only if configured in .env)
    if (CONTACT_WEBHOOK_URL) {
      try {
        const res = await fetch(CONTACT_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(record),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.status === 'ok') {
            return { ...record, deliveredVia: 'email', providerResponse: data };
          }
        }
      } catch {
        // Fall through to Web3Forms / FormSubmit if webhook fails or is un-deployed
      }
    }

    // 2. Web3Forms (works reliably on localhost and deployed sites if key is set)
    if (WEB3FORMS_ACCESS_KEY) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject:
              payload.subject ||
              `New OXRO Rider Inquiry (${payload.name || payload.phone || 'Web'})`,
            from_name: payload.name || 'OXRO Website',
            name: payload.name || 'OXRO Rider Lead',
            email: payload.email || RECEIVER_EMAIL,
            phone: payload.phone || 'Not provided',
            city: payload.city || 'Not provided',
            message: payload.message || '',
          }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          return { ...record, deliveredVia: 'email', providerResponse: data };
        }
      } catch {
        // Fall through
      }
    }

    // 3. FormSubmit direct AJAX to oxroprivateltd2026@gmail.com
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name || 'OXRO Rider Lead',
          email: payload.email || RECEIVER_EMAIL,
          phone: payload.phone || 'Not provided',
          city: payload.city || 'Not provided',
          message: payload.message || '',
          _subject:
            payload.subject || `New OXRO Rider Inquiry (${payload.name || payload.phone || 'Web'})`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const msg = String(data.message || '');
      if (msg.toLowerCase().includes('activat')) {
        return {
          ...record,
          deliveredVia: 'activation_required',
          providerMessage: msg,
        };
      }

      if (!response.ok || data.success === false || data.success === 'false') {
        throw new Error(msg || `Email service returned status ${response.status}`);
      }

      return {
        ...record,
        deliveredVia: 'email',
        providerResponse: data,
      };
    } catch (err) {
      return {
        ...record,
        deliveredVia: 'fallback',
        errorMessage: err.message,
        mailtoUrl: buildMailtoFallback(payload),
      };
    }
  },
};
