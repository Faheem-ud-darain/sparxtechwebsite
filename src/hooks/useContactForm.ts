import { useState } from 'react';
import { CONTACT_INFO } from '@/data/constants';
export const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface UseContactFormReturn {
  formData: ContactFormData;
  status: 'idle' | 'submitting' | 'success' | 'error' | 'handoff';
  errorMessage: string | null;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  reset: () => void;
  setFormField: (name: keyof ContactFormData, value: string) => void;
}

const INITIAL_STATE: ContactFormData = { name: '', email: '', message: '' };

export function useContactForm(): UseContactFormReturn {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_STATE);
  const [status, setStatus] = useState<UseContactFormReturn['status']>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage(null);

    // Basic client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all fields.');
      return;
    }

    try {
      if (!contactEndpoint) {
        const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
        window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent('SPARX project enquiry')}&body=${encodeURIComponent(body)}`;
        setStatus('handoff');
        return;
      }
      const endpoint = contactEndpoint;

      const res = await fetch(endpoint, {
        method: 'POST',
        signal: AbortSignal.timeout(15000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok || res.headers.get('content-type')?.includes('text/html')) throw new Error(`Server responded with ${res.status}`);

      setStatus('success');
      setFormData(INITIAL_STATE);
    } catch {
      setStatus('error');
      setErrorMessage(
        'Unable to send your message. Please use the email or WhatsApp contact details instead.',
      );
    }
  };

  const reset = () => {
    setFormData(INITIAL_STATE);
    setStatus('idle');
    setErrorMessage(null);
  };

  const setFormField = (name: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return { formData, status, errorMessage, handleChange, handleSubmit, reset, setFormField };
}
