import React, { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from '@inertiajs/react';

// Simpan posisi pill terakhir di module scope agar tidak pernah reset ke kiri (0px)
// saat Inertia melakukan perpindahan halaman / remount layout.
let lastPillRect = null;

/**
 * Floating pill bottom navigation bar khusus tampilan mobile (< lg).
 * - Latar kapsul putih transparan dengan frosted blur (backdrop-blur-xl)
 * - Indikator pill hijau meluncur halus dari posisi menu sebelumnya ke menu aktif
 */
export default function MobileBottomNav({ items = [], isActive }) {
    const containerRef = useRef(null);
    const itemRefs = useRef([]);
    const [pillStyle, setPillStyle] = useState(() =>
        lastPillRect
            ? { left: lastPillRect.left, width: lastPillRect.width, ready: true, animate: false }
            : { left: 0, width: 0, ready: false, animate: false },
    );

    const activeIndex = items.findIndex((item) =>
        typeof isActive === 'function' ? isActive(item.href) : false,
    );

    useLayoutEffect(() => {
        const container = containerRef.current;
        const activeEl = itemRefs.current[activeIndex];
        if (!container || !activeEl) {
            setPillStyle((prev) => ({ ...prev, ready: false, animate: false }));
            return;
        }

        const measure = () => {
            const cRect = container.getBoundingClientRect();
            const aRect = activeEl.getBoundingClientRect();
            return {
                left: aRect.left - cRect.left,
                width: aRect.width,
            };
        };

        let raf1 = null;
        let raf2 = null;

        if (!lastPillRect) {
            const next = measure();
            lastPillRect = next;
            setPillStyle({ left: next.left, width: next.width, ready: true, animate: false });
        } else {
            // Mulai dari posisi terakhir tanpa transisi agar tidak melompat dari x=0
            setPillStyle({
                left: lastPillRect.left,
                width: lastPillRect.width,
                ready: true,
                animate: false,
            });
            raf1 = requestAnimationFrame(() => {
                raf2 = requestAnimationFrame(() => {
                    const next = measure();
                    lastPillRect = next;
                    setPillStyle({ left: next.left, width: next.width, ready: true, animate: true });
                });
            });
        }

        const onResize = () => {
            const next = measure();
            lastPillRect = next;
            setPillStyle({ left: next.left, width: next.width, ready: true, animate: false });
        };

        window.addEventListener('resize', onResize);

        return () => {
            if (raf1) cancelAnimationFrame(raf1);
            if (raf2) cancelAnimationFrame(raf2);
            window.removeEventListener('resize', onResize);
        };
    }, [activeIndex, items.length]);

    if (!Array.isArray(items) || items.length === 0) return null;

    const navNode = (
        <nav
            aria-label="Navigasi Mobile"
            className="lg:hidden fixed bottom-4 inset-x-3 z-[9999] flex justify-center pointer-events-none"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
            <div
                ref={containerRef}
                className="pointer-events-auto relative w-full max-w-md rounded-full bg-white/75 backdrop-blur-xl shadow-[0_12px_36px_rgba(15,23,42,0.18)] border border-white/70 ring-1 ring-slate-200/75 px-2 py-1.5 flex items-center justify-between gap-1"
            >
                {/* Sliding Active Green Pill */}
                <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1.5 bottom-1.5 rounded-full bg-emerald-700 shadow-sm shadow-emerald-900/25 ${
                        pillStyle.animate
                            ? 'transition-[left,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
                            : ''
                    } ${pillStyle.ready ? 'opacity-100' : 'opacity-0'}`}
                    style={{
                        left: `${pillStyle.left}px`,
                        width: `${pillStyle.width}px`,
                    }}
                />

                {items.map(({ href, shortLabel, mobileLabel, label, Icon }, idx) => {
                    const active = idx === activeIndex;
                    const displayLabel = shortLabel || mobileLabel || label;

                    return (
                        <Link
                            key={href}
                            ref={(el) => {
                                itemRefs.current[idx] = el;
                            }}
                            href={href}
                            title={mobileLabel || label}
                            aria-label={mobileLabel || label}
                            className={`relative z-10 inline-flex items-center justify-center rounded-full h-10 transition-colors duration-200 shrink-0 ${
                                active
                                    ? 'text-white px-3.5 gap-1.5 font-bold text-xs'
                                    : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50/70 w-10 gap-0 active:scale-95'
                            }`}
                        >
                            <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={active ? 2.3 : 1.9} />
                            <span
                                className={`overflow-hidden whitespace-nowrap leading-none transition-all duration-200 ease-out ${
                                    active ? 'max-w-[96px] opacity-100' : 'max-w-0 opacity-0'
                                }`}
                            >
                                {displayLabel}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );

    if (typeof document !== 'undefined' && document.body) {
        return createPortal(navNode, document.body);
    }

    return navNode;
}
