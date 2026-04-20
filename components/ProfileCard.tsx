"use client";

import { useEffect, useRef } from "react";
import styles from "@/components/ProfileCard.module.css";

type ProfileCardProps = {
  avatarUrl: string;
  name: string;
  title: string;
  handle: string;
  status?: string;
  contactText?: string;
  showUserInfo?: boolean;
  onContactClick?: () => void;
  enableTilt?: boolean;
};

export default function ProfileCard({
  avatarUrl,
  name,
  title,
  handle,
  status = "Open to opportunities",
  contactText = "Contact",
  showUserInfo = true,
  onContactClick,
  enableTilt = true,
}: ProfileCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enableTilt || !wrapperRef.current || !cardRef.current) {
      return;
    }

    const wrapper = wrapperRef.current;
    const card = cardRef.current;

    const updateFromEvent = (clientX: number, clientY: number) => {
      const rect = wrapper.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const percentX = Math.min(Math.max((x / rect.width) * 100, 0), 100);
      const percentY = Math.min(Math.max((y / rect.height) * 100, 0), 100);
      const rotateX = ((percentY - 50) / 50) * -7;
      const rotateY = ((percentX - 50) / 50) * 8;

      wrapper.style.setProperty("--pointer-x", `${percentX}%`);
      wrapper.style.setProperty("--pointer-y", `${percentY}%`);
      wrapper.style.setProperty("--rotate-x", `${rotateX}deg`);
      wrapper.style.setProperty("--rotate-y", `${rotateY}deg`);
    };

    const onPointerMove = (event: PointerEvent) => {
      card.classList.add(styles.active);
      updateFromEvent(event.clientX, event.clientY);
    };

    const onPointerLeave = () => {
      card.classList.remove(styles.active);
      wrapper.style.setProperty("--pointer-x", "50%");
      wrapper.style.setProperty("--pointer-y", "50%");
      wrapper.style.setProperty("--rotate-x", "0deg");
      wrapper.style.setProperty("--rotate-y", "0deg");
    };

    wrapper.addEventListener("pointermove", onPointerMove);
    wrapper.addEventListener("pointerleave", onPointerLeave);

    return () => {
      wrapper.removeEventListener("pointermove", onPointerMove);
      wrapper.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [enableTilt]);

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <div className={styles.glow} />
      <div ref={cardRef} className={styles.card}>
        <div className={styles.shine} />
        <div className={styles.avatarFrame}>
          <img
            src={avatarUrl}
            alt={`${name} portrait`}
            className={styles.avatar}
            loading="lazy"
          />
        </div>

        <div className={styles.details}>
          <p className={styles.handle}>@{handle}</p>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.title}>{title}</p>
        </div>

        {showUserInfo ? (
          <div className={styles.userInfo}>
            <div>
              <p className={styles.statusLabel}>Status</p>
              <p className={styles.status}>{status}</p>
            </div>
            <button
              type="button"
              onClick={onContactClick}
              className={styles.contactButton}
            >
              {contactText}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
