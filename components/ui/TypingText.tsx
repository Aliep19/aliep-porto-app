"use client";

import { useEffect, useState } from "react";

interface TypingTextProps {
    text: string;
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseDuration?: number;
    className?: string;
}

export function TypingText({
    text,
    typingSpeed = 50,
    deletingSpeed = 30,
    pauseDuration = 1800,
    className = "",
}: TypingTextProps) {
    const [displayedText, setDisplayedText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        let timeout: NodeJS.Timeout;

        if (!isDeleting && displayedText.length < text.length) {
            // Fase 1: Kebuka (mengetik karakter satu per satu)
            timeout = setTimeout(() => {
                setDisplayedText(text.slice(0, displayedText.length + 1));
            }, typingSpeed);
        } else if (!isDeleting && displayedText.length === text.length) {
            // Fase 2: Teks sudah penuh, jeda sebentar sebelum mulai menghapus
            timeout = setTimeout(() => {
                setIsDeleting(true);
            }, pauseDuration);
        } else if (isDeleting && displayedText.length > 0) {
            // Fase 3: Ketutup (menghapus karakter satu per satu)
            timeout = setTimeout(() => {
                setDisplayedText(text.slice(0, displayedText.length - 1));
            }, deletingSpeed);
        } else if (isDeleting && displayedText.length === 0) {
            // Fase 4: Sudah habis terhapus, mulai ketik ulang dari awal
            timeout = setTimeout(() => {
                setIsDeleting(false);
            }, 400);
        }

        return () => clearTimeout(timeout);
    }, [displayedText, isDeleting, text, typingSpeed, deletingSpeed, pauseDuration]);

    return (
        <p className={`min-h-[1.25rem] ${className}`}>
            {displayedText}
            <span className="ml-0.5 inline-block h-3.5 w-[1.5px] translate-y-[2px] animate-pulse bg-white" />
        </p>
    );
}