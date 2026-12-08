'use client';

import { Send, X } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import type { UIMessages } from '@/data/i18n';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { withBasePath } from '@/lib/assetPath';

export interface MoriaDoorsPortalProps {
  isOpen: boolean;
  labels: UIMessages['riddle'];
  recipientEmail: string;
  onClose: () => void;
  onMailto?: (mailtoUrl: string) => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function buildContactMailtoUrl(params: {
  recipientEmail: string;
  name: string;
  email: string;
  message: string;
}): string {
  const subject = `[Portfolio] Contato de ${params.name}`;
  const body = [
    `Nome: ${params.name}`,
    `E-mail: ${params.email}`,
    '',
    params.message,
  ].join('\n');

  return `mailto:${params.recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Animated Doors of Durin overlay with a focus-trapped contact dialog.
 */
export function MoriaDoorsPortal({
  isOpen,
  labels,
  recipientEmail,
  onClose,
  onMailto,
}: MoriaDoorsPortalProps) {
  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <MoriaDoorsPortalContent
      labels={labels}
      recipientEmail={recipientEmail}
      onClose={onClose}
      onMailto={onMailto}
    />,
    document.body,
  );
}

function MoriaDoorsPortalContent({
  labels,
  recipientEmail,
  onClose,
  onMailto,
}: Omit<MoriaDoorsPortalProps, 'isOpen'>) {
  const reducedMotion = useReducedMotion();
  const titleId = useId();
  const subtitleId = useId();
  const nameInputId = useId();
  const emailInputId = useId();
  const messageInputId = useId();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  const [doorsSlidOpen, setDoorsSlidOpen] = useState(false);
  const [videoFinished, setVideoFinished] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMailtoUrl, setSubmittedMailtoUrl] = useState('');

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (reducedMotion || videoFailed || videoFinished) {
      return;
    }

    const safetyTimer = window.setTimeout(() => {
      setVideoFinished(true);
    }, 3500);

    return () => {
      window.clearTimeout(safetyTimer);
    };
  }, [reducedMotion, videoFailed, videoFinished]);

  useEffect(() => {
    if (reducedMotion || !videoFailed) {
      return;
    }

    const timer = window.setTimeout(() => {
      setDoorsSlidOpen(true);
    }, 120);

    return () => {
      window.clearTimeout(timer);
    };
  }, [reducedMotion, videoFailed]);

  useEffect(() => {
    const previousActiveElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) {
        return;
      }

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => !element.hasAttribute('disabled'));

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (
          activeElement === firstElement ||
          !dialogRef.current.contains(activeElement)
        ) {
          event.preventDefault();
          lastElement.focus();
        }
      } else if (
        activeElement === lastElement ||
        !dialogRef.current.contains(activeElement)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActiveElement && previousActiveElement.isConnected) {
        previousActiveElement.focus();
      }
    };
  }, []);

  const showVideo = !reducedMotion && !videoFailed;
  const isDoorsOpen = reducedMotion || doorsSlidOpen;
  const isDialogRevealed = reducedMotion || videoFailed || videoFinished;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (
      !trimmedName ||
      !EMAIL_PATTERN.test(trimmedEmail) ||
      !trimmedMessage
    ) {
      setFormError(labels.contactErrorMessage);
      setSubmittedMailtoUrl('');
      return;
    }

    const mailtoUrl = buildContactMailtoUrl({
      recipientEmail,
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    });

    setFormError('');
    setSubmittedMailtoUrl(mailtoUrl);

    if (onMailto) {
      onMailto(mailtoUrl);
    } else {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <div
      data-testid="moria-doors-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitleId}
        className={`relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-md border border-[#7dd3fc]/40 bg-surface-container-low p-6 shadow-[0_0_40px_-10px_rgba(125,211,252,0.35)] sm:p-8 ${
          reducedMotion ? '' : 'transition-opacity duration-500 ease-out'
        } ${isDialogRevealed ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-outline-variant/60 pb-4">
          <div className="space-y-1">
            <h2
              id={titleId}
              className="font-display text-xl font-semibold text-[#7dd3fc] sm:text-2xl"
            >
              {labels.portalTitle}
            </h2>
            <p id={subtitleId} className="text-sm text-on-surface-variant">
              {labels.portalSubtitle}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={labels.portalCloseLabel}
            className="shrink-0 rounded border border-outline-variant bg-surface-container p-2 text-on-surface-variant transition-colors duration-200 hover:border-[#7dd3fc] hover:text-[#7dd3fc]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={nameInputId}
              className="font-mono text-xs tracking-wider text-primary uppercase"
            >
              {labels.contactNameLabel}
            </label>
            <input
              id={nameInputId}
              name="name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={labels.contactNamePlaceholder}
              className="w-full rounded border border-outline-variant bg-surface-container px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-[#7dd3fc] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={emailInputId}
              className="font-mono text-xs tracking-wider text-primary uppercase"
            >
              {labels.contactEmailLabel}
            </label>
            <input
              id={emailInputId}
              name="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={labels.contactEmailPlaceholder}
              className="w-full rounded border border-outline-variant bg-surface-container px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-[#7dd3fc] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={messageInputId}
              className="font-mono text-xs tracking-wider text-primary uppercase"
            >
              {labels.contactMessageLabel}
            </label>
            <textarea
              id={messageInputId}
              name="message"
              required
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={labels.contactMessagePlaceholder}
              className="w-full resize-y rounded border border-outline-variant bg-surface-container px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-[#7dd3fc] focus:outline-none"
            />
          </div>

          {formError ? (
            <p
              role="alert"
              className="font-mono text-xs text-error"
            >
              {formError}
            </p>
          ) : null}

          {submittedMailtoUrl ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded border border-[#7dd3fc]/40 bg-surface-container px-3.5 py-2.5 font-mono text-xs text-[#7dd3fc]"
            >
              <p>{labels.contactSuccessMessage}</p>
              <a
                href={submittedMailtoUrl}
                className="mt-1 inline-block underline hover:text-primary"
              >
                {recipientEmail}
              </a>
            </div>
          ) : null}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded border border-[#7dd3fc]/60 bg-[#7dd3fc]/15 px-5 py-2.5 font-display text-xs font-semibold tracking-widest text-[#7dd3fc] uppercase transition-colors duration-200 hover:bg-[#7dd3fc]/25"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{labels.contactSubmitLabel}</span>
            </button>
          </div>
        </form>
      </div>

      {showVideo && !videoFinished ? (
        <video
          ref={(el) => {
            if (el) {
              el.setAttribute('muted', '');
            }
          }}
          src={withBasePath('/video/moria-doors.webm')}
          autoPlay
          muted
          playsInline
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 h-full w-full object-cover brightness-110"
          onEnded={() => setVideoFinished(true)}
          onError={() => setVideoFailed(true)}
        />
      ) : null}

      {/* Left Door Leaf */}
      <div
        aria-hidden="true"
        data-testid="moria-door-left"
        data-reduced-motion={reducedMotion ? 'true' : 'false'}
        hidden={showVideo}
        style={{
          transform: isDoorsOpen ? 'translateX(-100%)' : 'translateX(0%)',
        }}
        className={`pointer-events-none fixed inset-y-0 left-0 z-20 flex w-[50vw] items-center justify-end border-r border-[#7dd3fc]/60 bg-obsidian/95 ${
          showVideo ? 'hidden ' : ''
        }${
          reducedMotion
            ? ''
            : 'transition-transform duration-700 ease-out will-change-transform'
        }`}
      >
        <svg
          viewBox="0 0 120 240"
          className="h-64 w-32 text-[#7dd3fc] drop-shadow-[0_0_12px_rgba(125,211,252,0.85)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M120 20 C60 20 20 65 20 120 L20 225 L120 225" />
          <path d="M95 55 L75 75 L95 95 M75 75 L55 75" />
          <path d="M90 120 C70 120 60 135 75 150 C90 165 70 180 55 170" />
          <circle cx="80" cy="195" r="8" />
        </svg>
      </div>

      {/* Right Door Leaf */}
      <div
        aria-hidden="true"
        data-testid="moria-door-right"
        data-reduced-motion={reducedMotion ? 'true' : 'false'}
        hidden={showVideo}
        style={{
          transform: isDoorsOpen ? 'translateX(100%)' : 'translateX(0%)',
        }}
        className={`pointer-events-none fixed inset-y-0 right-0 z-20 flex w-[50vw] items-center justify-start border-l border-[#7dd3fc]/60 bg-obsidian/95 ${
          showVideo ? 'hidden ' : ''
        }${
          reducedMotion
            ? ''
            : 'transition-transform duration-700 ease-out will-change-transform'
        }`}
      >
        <svg
          viewBox="0 0 120 240"
          className="h-64 w-32 text-[#7dd3fc] drop-shadow-[0_0_12px_rgba(125,211,252,0.85)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M0 20 C60 20 100 65 100 120 L100 225 L0 225" />
          <path d="M25 55 L45 75 L25 95 M45 75 L65 75" />
          <path d="M30 120 C50 120 60 135 45 150 C30 165 50 180 65 170" />
          <circle cx="40" cy="195" r="8" />
        </svg>
      </div>
    </div>
  );
}
