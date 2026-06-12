import * as React from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "../lib/utils"

// Color schemas for custom styling
const colorSchemas = {
    gray: {
        level0: "bg-zinc-100 dark:bg-zinc-900",
        level1: "bg-zinc-300 dark:bg-zinc-800",
        level2: "bg-zinc-400 dark:bg-zinc-700",
        level3: "bg-zinc-600 dark:bg-zinc-500",
        level4: "bg-zinc-800 dark:bg-zinc-300",
    },
    green: {
        level0: "bg-zinc-100 dark:bg-zinc-900",
        level1: "bg-emerald-200 dark:bg-emerald-900",
        level2: "bg-emerald-300 dark:bg-emerald-700",
        level3: "bg-emerald-400 dark:bg-emerald-500",
        level4: "bg-emerald-500 dark:bg-emerald-400",
    },
    blue: {
        level0: "bg-zinc-100 dark:bg-zinc-900",
        level1: "bg-blue-200 dark:bg-blue-900",
        level2: "bg-blue-300 dark:bg-blue-700",
        level3: "bg-blue-400 dark:bg-blue-500",
        level4: "bg-blue-500 dark:bg-blue-400",
    },
    purple: {
        level0: "bg-zinc-100 dark:bg-zinc-900",
        level1: "bg-purple-200 dark:bg-purple-900",
        level2: "bg-purple-300 dark:bg-purple-700",
        level3: "bg-purple-400 dark:bg-purple-500",
        level4: "bg-purple-500 dark:bg-purple-400",
    },
    orange: {
        level0: "bg-zinc-100 dark:bg-zinc-900",
        level1: "bg-orange-200 dark:bg-orange-900",
        level2: "bg-orange-300 dark:bg-orange-700",
        level3: "bg-orange-400 dark:bg-orange-500",
        level4: "bg-orange-500 dark:bg-orange-400",
    },
}

function getLevelClass(level, schema = "green") {
    const s = colorSchemas[schema] || colorSchemas.green
    switch (level) {
        case "FIRST_QUARTILE":
            return s.level1
        case "SECOND_QUARTILE":
            return s.level2
        case "THIRD_QUARTILE":
            return s.level3
        case "FOURTH_QUARTILE":
            return s.level4
        case "NONE":
        default:
            return s.level0
    }
}

function getShapeClass(shape) {
    switch (shape) {
        case "circle":
            return "rounded-full"
        case "square":
            return "rounded-none"
        case "squircle":
            return "rounded-sm" // Approximation
        case "rounded":
        default:
            return "rounded-[2px]"
    }
}

export function GithubCalendar({
    username,
    variant = "default",
    shape = "rounded",
    glowIntensity = 5,
    className,
    showTotal = true,
    colorSchema = "green",
}) {
    const [data, setData] = React.useState(null)
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState(null)
    const [hoveredDate, setHoveredDate] = React.useState(null)
    const [hoveredCount, setHoveredCount] = React.useState(null)
    const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 })
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    React.useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const response = await fetch(
                    `https://github-contributions-api.deno.dev/${username}.json`
                )
                if (!response.ok) {
                    throw new Error("Failed to fetch GitHub data")
                }
                const jsonData = await response.json()
                setData(jsonData)
            } catch (err) {
                setError(err instanceof Error ? err.message : "An error occurred")
            } finally {
                setLoading(false)
            }
        }

        if (username) {
            fetchData()
        }
    }, [username])

    if (error) {
        return (
            <div className={cn("p-4 rounded-lg border border-red-200 bg-red-50 text-red-500 text-sm", className)}>
                Error: {error}
            </div>
        )
    }

    if (loading) {
        return (
            <div className={cn("w-full h-32 animate-pulse bg-zinc-100 dark:bg-zinc-800 rounded-xl", className)} />
        )
    }

    const weeks = data?.contributions || []

    return (
        <div className={cn("w-max max-w-full flex flex-col gap-4", className)}>
            {showTotal && (
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <svg height="16" aria-hidden="true" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" className="fill-current text-muted-foreground">
                            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"></path>
                        </svg>
                        <span className="font-semibold text-sm">@{username}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                        {data?.totalContributions} contributions
                    </span>
                </div>
            )}

            <div
                className="relative flex flex-nowrap gap-[3px] w-max max-w-full"
                onMouseLeave={() => {
                    setHoveredDate(null)
                    setHoveredCount(null)
                }}
            >
                {/* Simple Tooltip */}
                {hoveredDate && mounted && createPortal(
                    <div
                        className="fixed z-[9999] pointer-events-none px-3 py-1.5 bg-zinc-950 text-zinc-50 dark:bg-white dark:text-zinc-950 text-xs rounded-md shadow-2xl border border-zinc-800 dark:border-zinc-200 whitespace-nowrap font-sans"
                        style={{
                            left: mousePos.x,
                            top: mousePos.y - 8,
                            transform: "translateX(-50%) translateY(-100%)",
                            animation: "calendar-tooltip-in 0.12s cubic-bezier(0.16, 1, 0.3, 1) forwards"
                        }}
                    >
                        <span className="font-bold mr-1">{hoveredCount}</span>
                        <span className="text-zinc-400 dark:text-zinc-500">contributions on {hoveredDate}</span>
                    </div>,
                    document.body
                )}

                {weeks.map((week, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-[3px] w-[14px]">
                        {week.map((day, dayIndex) => {
                            const isGlowing = variant === "city-lights" && day.contributionCount > 0;
                            const isMinimal = variant === "minimal";
                            const shapeClass = getShapeClass(shape);

                            return (
                                <motion.div
                                    key={day.date}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{
                                        delay: weekIndex * 0.005 + dayIndex * 0.005,
                                        type: "spring",
                                        stiffness: 260,
                                        damping: 20
                                    }}
                                    onMouseEnter={(e) => {
                                        setHoveredDate(day.date)
                                        setHoveredCount(day.contributionCount)
                                        const rect = e.currentTarget.getBoundingClientRect()
                                        setMousePos({
                                            x: rect.left + rect.width / 2,
                                            y: rect.top
                                        })
                                    }}
                                    className={cn(
                                        "w-full aspect-square transition-colors duration-200",
                                        getLevelClass(day.contributionLevel, colorSchema),
                                        isGlowing && "z-10",
                                        shapeClass,
                                        isMinimal && "rounded-full scale-75",
                                    )}
                                    style={
                                        isGlowing ? {
                                            boxShadow: day.contributionLevel !== "NONE"
                                                ? `0 0 ${day.contributionCount > 3 ? `${glowIntensity * 1.5}px` : `${glowIntensity}px`} ${colorSchema === 'green' ? '#10b981' :
                                                    colorSchema === 'blue' ? '#3b82f6' :
                                                        colorSchema === 'purple' ? '#a855f7' :
                                                            '#f97316'
                                                }`
                                                : 'none'
                                        } : undefined
                                    }
                                />
                            )
                        })}
                    </div>
                ))}
            </div>
            <style>{`
                @keyframes calendar-tooltip-in {
                    from {
                        opacity: 0;
                        transform: translateX(-50%) translateY(-95%) scale(0.96);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(-50%) translateY(-100%) scale(1);
                    }
                }
            `}</style>
        </div>
    )
}
