import React, { useEffect, useState } from 'react'
import { router } from '@inertiajs/react'
import { HeartPulse } from 'lucide-react';
import useImport from '@/hooks/use-import';

export default function NavigationProgress() {
    const [loading, setLoading] = useState(false)
    const { tc } = useImport()

    useEffect(() => {
        const removeStart = router.on("start", () => {
            setLoading(true)
        })

        const removeFinish = router.on("finish", () => {
            setLoading(false)
        })

        return () => {
            removeStart()
            removeFinish()
        }
    }, [])

    if (!loading) return null;
    return (
        // <div
        //     aria-hidden="true"
        //     className={`
        //         fixed inset-x-0 top-0 z-[9999]
        //         h-[3px] overflow-hidden
        //         transition-opacity duration-300
        //         ${loading ? 'opacity-100' : 'opacity-0'}
        //     `}
        // >
        //     <div
        //         className={`
        //             h-full w-[40%]
        //             rounded-full
        //             bg-gradient-to-r
        //             from-emerald-400
        //             via-emerald-500
        //             to-teal-400
        //             shadow-[0_0_10px_rgba(16,185,129,0.5)]
        //             ${loading ? 'animate-[navigation-progress_1.2s_ease-in-out_infinite]' : ''}
        //         `}
        //     />
        // </div>
        <div
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-9999 flex items-center justify-center
                       bg-background/40 backdrop-blur-[3px]"
        >
            <div className="flex flex-col items-center gap-4 rounded-2xl
                            border bg-card/95 px-10 py-8 shadow-xl
                            animate-in fade-in zoom-in-95 duration-200">

                <div className="relative flex h-16 w-16 items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-4
                                    border-emerald-500/15" />

                    <div className="absolute inset-0 rounded-full border-4
                                    border-transparent border-t-emerald-500
                                    animate-spin" />

                    <HeartPulse
                        className="h-7 w-7 text-emerald-600"
                        strokeWidth={2}
                    />
                </div>

                <div className="space-y-1 text-center">
                    <p className="text-sm font-semibold text-foreground">
                        {tc("loading-page")}
                    </p>

                    <p className="text-xs text-muted-foreground">
                        {tc("please-wait")}
                    </p>
                </div>
            </div>
        </div>
    )
}
