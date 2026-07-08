"use client";

import { useState } from 'react';
import styles from './page.module.css';

type EntryPath = 'already_in_trucking' | 'wants_trucking_income' | null;
type IntentPath = 'income_without_buying_truck' | 'allocate_capital_inside_trucking' | 'wants_income_strategy' | 'needs_full_explanation' | null;


export default function FunnelClient() {
  const [step, setStep] = useState<1 | 2>(1);
  const [entryPath, setEntryPath] = useState<EntryPath>(null);
  const [intentPath, setIntentPath] = useState<IntentPath>(null);
  
  const handleStep1Select = (path: EntryPath) => {
    setEntryPath(path);
    // Soft transition to the next step
    setTimeout(() => {
      setStep(2);
      setIntentPath(null); 
    }, 200);
  };

  const handleStep2Select = (path: IntentPath) => {
    setIntentPath(path);
  };

  const goBack = () => {
    setStep(1);
    setIntentPath(null);
  };

  const handleOpenLiveChat = () => {
    if (!entryPath || !intentPath) return;

    // Store state in localStorage as a backup
    localStorage.setItem('truck_blueprint_source', 'truck_income_blueprint');
    localStorage.setItem('truck_blueprint_entry', entryPath);
    localStorage.setItem('truck_blueprint_intent', intentPath);

    // Route to the chat handoff page with context in query params
    const params = new URLSearchParams({ entry: entryPath, intent: intentPath });
    window.location.href = `/chat?${params.toString()}`;
  };

  return (
    <main className={styles.container}>
      <div className={styles.ambientLight} />
      
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <h1 className={styles.title}>Truck Income Blueprint</h1>
          <p className={styles.subtitle}>Let's get you to the right conversation.</p>
        </div>

        {step === 1 && (
          <div className={styles.stepContainer} role="region" aria-label="Step 1: Your current situation">
            <div 
              className={`${styles.optionCard} ${entryPath === 'already_in_trucking' ? styles.selected : ''}`}
              onClick={() => handleStep1Select('already_in_trucking')}
              role="button"
              tabIndex={0}
              id="opt_already_trucking"
            >
              <h2 className={styles.optionTitle}>I'm already in trucking</h2>
              <p className={styles.optionSubtitle}>I have existing operations, knowledge, or assets.</p>
            </div>
            
            <div 
              className={`${styles.optionCard} ${entryPath === 'wants_trucking_income' ? styles.selected : ''}`}
              onClick={() => handleStep1Select('wants_trucking_income')}
              role="button"
              tabIndex={0}
              id="opt_wants_income"
            >
              <h2 className={styles.optionTitle}>I want trucking income</h2>
              <p className={styles.optionSubtitle}>I am looking for hands-free or passive strategies without buying trucks.</p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className={styles.stepContainer} role="region" aria-label="Step 2: Your goals">
            <button className={styles.backButton} onClick={goBack} aria-label="Go back to step 1">
              ← Back
            </button>
            
            {entryPath === 'already_in_trucking' ? (
              <>
                <div 
                  className={`${styles.optionCard} ${intentPath === 'income_without_buying_truck' ? styles.selected : ''}`}
                  onClick={() => handleStep2Select('income_without_buying_truck')}
                  role="button"
                  tabIndex={0}
                  id="opt_income_no_truck"
                >
                  <h2 className={styles.optionTitle}>Income without buying another truck</h2>
                  <p className={styles.optionSubtitle}>Maximize returns on your existing setup without scaling fleet size.</p>
                </div>
                
                <div 
                  className={`${styles.optionCard} ${intentPath === 'allocate_capital_inside_trucking' ? styles.selected : ''}`}
                  onClick={() => handleStep2Select('allocate_capital_inside_trucking')}
                  role="button"
                  tabIndex={0}
                  id="opt_allocate_capital"
                >
                  <h2 className={styles.optionTitle}>Allocate capital inside trucking</h2>
                  <p className={styles.optionSubtitle}>Put your capital to work in structured opportunities.</p>
                </div>
              </>
            ) : (
              <>
                <div 
                  className={`${styles.optionCard} ${intentPath === 'wants_income_strategy' ? styles.selected : ''}`}
                  onClick={() => handleStep2Select('wants_income_strategy')}
                  role="button"
                  tabIndex={0}
                  id="opt_see_strategy"
                >
                  <h2 className={styles.optionTitle}>I want to see the strategy first</h2>
                  <p className={styles.optionSubtitle}>Show me how the model works and the expected outcomes.</p>
                </div>
                
                <div 
                  className={`${styles.optionCard} ${intentPath === 'needs_full_explanation' ? styles.selected : ''}`}
                  onClick={() => handleStep2Select('needs_full_explanation')}
                  role="button"
                  tabIndex={0}
                  id="opt_full_explanation"
                >
                  <h2 className={styles.optionTitle}>I need a full explanation</h2>
                  <p className={styles.optionSubtitle}>Walk me through all details before I commit to anything.</p>
                </div>
              </>
            )}

            {intentPath && (
              <div className={styles.ctaContainer}>
                <button 
                  className={styles.chatCtaButton} 
                  onClick={handleOpenLiveChat}
                  id="btn_open_live_chat"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                  Open Live Chat
                </button>
                <p className={styles.ctaText}>You will be redirected to chat with our team.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
