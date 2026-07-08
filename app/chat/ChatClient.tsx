'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from './chat.module.css';

// ─── Types ────────────────────────────────────────────────────────────────────

type EntryPath = 'already_in_trucking' | 'wants_trucking_income' | 'unknown';
type IntentPath =
  | 'income_without_buying_truck'
  | 'allocate_capital_inside_trucking'
  | 'wants_income_strategy'
  | 'needs_full_explanation'
  | 'unknown';

interface BlueprintState {
  source: 'truck_income_blueprint';
  entry_path: EntryPath;
  intent_path: IntentPath;
  blueprint_summary: string;
  funnel_stage: 'live_chat_handoff';
  video_source: 'shorts';
}

interface DynamicCopy {
  headline: string;
  supportingText: string;
  pathBadge: string;
}

// ─── Tawk global type ─────────────────────────────────────────────────────────

declare global {
  interface Window {
    Tawk_API?: {
      onLoad?: () => void;
      setAttributes?: (attrs: Record<string, string>, cb?: (err: unknown) => void) => void;
      maximize?: () => void;
      toggle?: () => void;
    };
    Tawk_LoadStart?: Date;
  }
}

// ─── Constants ────────────────────────────────────────────────────────────────

const TAWK_PROPERTY_ID = '6a4955d05cd7e91d4f345ba4';
const TAWK_WIDGET_ID   = '1jsn7edso';

const VALID_ENTRIES: EntryPath[] = ['already_in_trucking', 'wants_trucking_income'];
const VALID_INTENTS: IntentPath[] = [
  'income_without_buying_truck',
  'allocate_capital_inside_trucking',
  'wants_income_strategy',
  'needs_full_explanation',
];

// ─── Copy map ─────────────────────────────────────────────────────────────────

function deriveCopy(entry: EntryPath, intent: IntentPath): DynamicCopy {
  if (entry === 'already_in_trucking' && intent === 'income_without_buying_truck') {
    return {
      headline: 'Create trucking-linked income without another truck headache',
      supportingText:
        "You're already in trucking, so we'll skip the basics. Start the chat below and we'll walk you through a route built for people who want exposure to trucking income without taking on another full truck.",
      pathBadge: 'Already in trucking · Income without another truck',
    };
  }
  if (entry === 'already_in_trucking' && intent === 'allocate_capital_inside_trucking') {
    return {
      headline: 'Put capital to work inside trucking — without guessing',
      supportingText:
        "You already know the space. Start the chat below and we'll walk you through a trucking-income route designed for people evaluating where to allocate capital inside the industry.",
      pathBadge: 'Already in trucking · Capital allocation',
    };
  }
  if (entry === 'wants_trucking_income' && intent === 'wants_income_strategy') {
    return {
      headline: "Let's walk through the trucking income strategy",
      supportingText:
        "If you're looking for trucking income without owning trucks directly, start the chat below and we'll break down how the strategy works, what the path can look like, and whether it fits what you're trying to do.",
      pathBadge: 'Wants trucking income · See strategy first',
    };
  }
  if (entry === 'wants_trucking_income' && intent === 'needs_full_explanation') {
    return {
      headline: 'Get the full breakdown before you commit to anything',
      supportingText:
        "Start the chat below and we'll walk you through the model from the ground up — how it works, how the income side is structured, and what to look at before making any decision.",
      pathBadge: 'Wants trucking income · Full explanation first',
    };
  }
  // Fallback
  return {
    headline: "Let's continue the trucking income conversation",
    supportingText:
      "Start the chat below and we'll help you find the right trucking income path based on what you're looking for.",
    pathBadge: '',
  };
}

// ─── Tawk loader hook ─────────────────────────────────────────────────────────

function useTawk(state: BlueprintState) {
  const [tawkReady, setTawkReady] = useState(false);
  const [tawkError, setTawkError] = useState(false);
  const scriptRef = useRef<HTMLScriptElement | null>(null);
  const attrsSet  = useRef(false);

  const pushAttributes = useCallback(() => {
    if (attrsSet.current) return;
    if (!window.Tawk_API?.setAttributes) return;

    const attrs: Record<string, string> = {
      source:            state.source,
      entry_path:        state.entry_path,
      intent_path:       state.intent_path,
      blueprint_summary: state.blueprint_summary,
      funnel_stage:      state.funnel_stage,
      video_source:      state.video_source,
    };

    window.Tawk_API.setAttributes(attrs, (err) => {
      if (err) console.warn('[Tawk] setAttributes error:', err);
    });
    attrsSet.current = true;
    setTawkReady(true);
  }, [state]);

  useEffect(() => {
    // Avoid double-loading if tawk is already present
    if (document.getElementById('tawk-script')) {
      if (window.Tawk_API) {
        const prevOnLoad = window.Tawk_API.onLoad;
        window.Tawk_API.onLoad = () => {
          prevOnLoad?.();
          pushAttributes();
        };
        // If already loaded, push immediately
        pushAttributes();
      }
      return;
    }

    window.Tawk_API = window.Tawk_API ?? {};
    window.Tawk_LoadStart = new Date();

    window.Tawk_API.onLoad = () => {
      pushAttributes();
    };

    const s = document.createElement('script');
    s.id    = 'tawk-script';
    s.async = true;
    s.charset = 'UTF-8';
    s.setAttribute('crossorigin', '*');
    s.src = `https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}`;

    s.onerror = () => {
      setTawkError(true);
    };

    document.head.appendChild(s);
    scriptRef.current = s;
  }, [pushAttributes]);

  const openChat = useCallback(() => {
    if (window.Tawk_API?.maximize) {
      window.Tawk_API.maximize();
    } else if (window.Tawk_API?.toggle) {
      window.Tawk_API.toggle();
    }
  }, []);

  const retry = useCallback(() => {
    setTawkError(false);
    attrsSet.current = false;
    // Remove old script and re-run
    const old = document.getElementById('tawk-script');
    old?.remove();
    window.Tawk_API = undefined;

    window.Tawk_API = {};
    window.Tawk_LoadStart = new Date();

    window.Tawk_API.onLoad = () => {
      pushAttributes();
    };

    const s = document.createElement('script');
    s.id    = 'tawk-script';
    s.async = true;
    s.charset = 'UTF-8';
    s.setAttribute('crossorigin', '*');
    s.src = `https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}`;
    s.onerror = () => setTawkError(true);
    document.head.appendChild(s);
    scriptRef.current = s;
  }, [pushAttributes]);

  return { tawkReady, tawkError, openChat, retry };
}

// ─── Chat icon SVG ────────────────────────────────────────────────────────────

function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ChatClient() {
  const searchParams = useSearchParams();

  // Parse + validate query params
  const rawEntry  = searchParams.get('entry') ?? '';
  const rawIntent = searchParams.get('intent') ?? '';

  const entry: EntryPath  = VALID_ENTRIES.includes(rawEntry as EntryPath)
    ? (rawEntry as EntryPath)
    : 'unknown';
  const intent: IntentPath = VALID_INTENTS.includes(rawIntent as IntentPath)
    ? (rawIntent as IntentPath)
    : 'unknown';

  const blueprintSummary =
    entry !== 'unknown' && intent !== 'unknown'
      ? deriveCopy(entry, intent).pathBadge
      : 'Unknown blueprint path';

  const state: BlueprintState = {
    source:            'truck_income_blueprint',
    entry_path:        entry,
    intent_path:       intent,
    blueprint_summary: blueprintSummary,
    funnel_stage:      'live_chat_handoff',
    video_source:      'shorts',
  };

  const copy = deriveCopy(entry, intent);
  const { tawkError, openChat, retry } = useTawk(state);

  return (
    <main className={styles.container}>
      <div className={styles.contentWrapper}>

        {/* Top label */}
        <div>
          <span className={styles.topLabel} aria-label="Truck Income Chat — live support">
            <span className={styles.topLabelDot} aria-hidden="true" />
            Truck Income Chat
          </span>
        </div>

        {/* Path badge (only when valid state) */}
        {copy.pathBadge && (
          <div>
            <span className={styles.pathBadge}>{copy.pathBadge}</span>
          </div>
        )}

        {/* Dynamic headline + supporting text */}
        <div className={styles.headlineBlock}>
          <h1 className={styles.headline}>{copy.headline}</h1>
          <p className={styles.supportingText}>{copy.supportingText}</p>
        </div>

        <hr className={styles.divider} />

        {/* CTA */}
        <div className={styles.ctaBlock}>
          <button
            id="btn_start_live_chat"
            className={styles.chatButton}
            onClick={openChat}
            aria-label="Open live chat"
          >
            <ChatIcon />
            Start Live Chat
          </button>
          <p className={styles.microcopy}>
            Your blueprint selections have already been carried into the conversation.
          </p>
        </div>

        {/* Tawk error fallback */}
        {tawkError && (
          <div className={styles.errorBox} role="alert">
            <p>
              Live chat is taking a little longer to load. Please refresh this page or try again in a moment.
            </p>
            <button className={styles.retryButton} onClick={retry}>
              Retry
            </button>
          </div>
        )}

        {/* Tawk widget mounts into the page via the injected script — no extra DOM node needed */}
        <div className={styles.tawkZone} aria-hidden="true" />

      </div>
    </main>
  );
}
