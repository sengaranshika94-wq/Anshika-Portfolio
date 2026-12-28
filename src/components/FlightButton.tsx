"use client";

import { useEffect, useRef } from 'react';
import { Send } from 'lucide-react';
import gsap from 'gsap';
import styles from './flight-button.module.css';

interface FlightButtonProps {
  pending: boolean;
  sent: boolean;
  label: string;
}

export function FlightButton({ pending, sent, label }: FlightButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!sent || !button || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animation = gsap.context(() => {
      gsap.set(button, { '--plane-opacity': 1 });
      gsap.to(button, {
        keyframes: [{
          '--left-wing-first-x': 50,
          '--left-wing-first-y': 100,
          '--right-wing-second-x': 50,
          '--right-wing-second-y': 100,
          duration: .2,
          onComplete() {
            gsap.set(button, {
              '--left-wing-first-y': 0,
              '--left-wing-second-x': 40,
              '--left-wing-second-y': 100,
              '--left-wing-third-x': 0,
              '--left-wing-third-y': 100,
              '--left-body-third-x': 40,
              '--right-wing-first-x': 50,
              '--right-wing-first-y': 0,
              '--right-wing-second-x': 60,
              '--right-wing-second-y': 100,
              '--right-wing-third-x': 100,
              '--right-wing-third-y': 100,
              '--right-body-third-x': 60
            })
          }
        }, {
          '--left-wing-third-x': 20,
          '--left-wing-third-y': 90,
          '--left-wing-second-y': 90,
          '--left-body-third-y': 90,
          '--right-wing-third-x': 80,
          '--right-wing-third-y': 90,
          '--right-body-third-y': 90,
          '--right-wing-second-y': 90,
          duration: .2
        }, {
          '--rotate': 50,
          '--left-wing-third-y': 95,
          '--left-wing-third-x': 27,
          '--right-body-third-x': 45,
          '--right-wing-second-x': 45,
          '--right-wing-third-x': 60,
          '--right-wing-third-y': 83,
          duration: .25
        }, {
          '--rotate': 60,
          '--plane-x': -8,
          '--plane-y': 40,
          duration: .2
        }, {
          '--rotate': 40,
          '--plane-x': 45,
          '--plane-y': -300,
          '--plane-opacity': 0,
          duration: .375
        }]
      })

      gsap.to(button, {
        keyframes: [{
          '--text-opacity': 0,
          '--border-radius': 0,
          duration: .11
        }, {
          duration: .14
        }, {
          duration: .25,
          delay: .1
        }, {
          '--trails-stroke': 171,
          duration: .22,
          delay: .22
        }, {
          '--success-opacity': 1,
          '--success-x': 0,
          duration: .2,
          delay: .15
        }, {
          '--success-stroke': 0,
          duration: .15
        }]
      })
    });
    return () => animation.revert();
  }, [sent]);

  return (
    <button
      ref={buttonRef}
      type="submit"
      className={styles.button}
      disabled={pending || sent}
      aria-busy={pending}
      data-sent={sent}
      aria-label={sent ? "Message sent" : pending ? "Sending message" : label}
    >
      <span className={styles.defaultText}>
        {pending ? "Sending…" : label}
        <Send aria-hidden="true" size={15} />
      </span>
      <span aria-hidden="true" className={styles.successText}>
        <svg viewBox="0 0 24 24">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>Sent
      </span>
      <svg className={styles.trails} viewBox="0 0 33 64">
        <path d="M26,4 C28,13.3333333 29,22.6666667 29,32 C29,41.3333333 28,50.6666667 26,60"></path>
        <path d="M6,4 C8,13.3333333 9,22.6666667 9,32 C9,41.3333333 8,50.6666667 6,60"></path>
      </svg>
      <div className={styles.plane}>
        <div className={styles.left}></div>
        <div className={styles.right}></div>
      </div>
    </button>
  );
}
