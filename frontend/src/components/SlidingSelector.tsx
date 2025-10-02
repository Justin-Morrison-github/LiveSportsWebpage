import { useRef, useState, useCallback, useEffect } from "react";
import SelectorButton from "./SelectorButton";

type SlidingSelectorProps = {
    options: string[];
    initialIndex?: number;
    // animation duration in ms
    duration?: number;
    // callback when selection changes
    onChange?: (index: number) => void;
};

export default function SlidingSelector({
    options,
    initialIndex = 0,
    duration = 420,
    onChange,
}: SlidingSelectorProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const contentRef = useRef<HTMLDivElement | null>(null);
    const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const [selected, setSelected] = useState<number>(
        Math.min(Math.max(initialIndex, 0), options.length - 1)
    );
    const [translate, setTranslate] = useState<number>(0);

    const recompute = useCallback(() => {
        const container = containerRef.current;
        const content = contentRef.current;
        if (!container || !content || options.length === 0) return;

        const containerW = container.getBoundingClientRect().width;
        const contentW = content.scrollWidth;

        // If content fits inside container, keep it left-aligned
        if (contentW <= containerW) {
            setTranslate(0);
            return;
        }

        const item = itemRefs.current[selected];
        if (!item) return;

        const itemRect = item.getBoundingClientRect();
        const contentRect = content.getBoundingClientRect();

        const itemCenter = itemRect.left - contentRect.left + itemRect.width / 2;
        let desired = containerW / 2 - itemCenter;

        const minTranslate = containerW - contentW; // negative
        const maxTranslate = 0;

        if (desired < minTranslate) desired = minTranslate;
        if (desired > maxTranslate) desired = maxTranslate;

        setTranslate(desired);
    }, [selected, options.length]);

    useEffect(() => {
        recompute();
    }, [selected, options.length, recompute]);

    useEffect(() => {
        const ro = new ResizeObserver(() => recompute());
        if (containerRef.current) ro.observe(containerRef.current);
        if (contentRef.current) ro.observe(contentRef.current);
        itemRefs.current.forEach((it) => it && ro.observe(it));

        const t = setTimeout(() => recompute(), 50);
        return () => {
            ro.disconnect();
            clearTimeout(t);
        };
    }, [recompute]);

    const handleClick = (index: number) => {
        if (index === selected) return;
        setSelected(index);
        onChange?.(index);
    };

    const handleKey = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowLeft") {
            setSelected((s) => Math.max(0, s - 1));
        } else if (e.key === "ArrowRight") {
            setSelected((s) => Math.min(options.length - 1, s + 1));
        }
    };

    return (
        <div className="w-full " >

            <div
                ref={containerRef}
                className="relative overflow-hidden w-full "
                onKeyDown={handleKey}
                tabIndex={-1}
            >
                <div
                    ref={contentRef}
                    className="flex items-center gap-2"
                    style={{
                        transform: `translateX(${translate}px)`,
                        transition: `transform ${duration}ms cubic-bezier(.2,.9,.25,1)`,
                        willChange: "transform",
                    }}
                >
                    {options.map((opt, i) => {
                        const isSelected = i === selected;
                        return (
                            <SelectorButton
                                key={i}
                                ref={(el) => { itemRefs.current[i] = el; }}
                                isSelected={isSelected}
                                onClick={() => handleClick(i)}
                            >
                                {opt}
                            </SelectorButton>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

