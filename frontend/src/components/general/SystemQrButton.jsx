import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export default function SystemQrButton() {
    const [isOpen, setIsOpen] = useState(false);
    const systemUrl = window.location.href;
    const isLocalhost = ["localhost", "127.0.0.1", "::1"].includes(
        window.location.hostname
    );
    const isInsecureOrigin = !window.isSecureContext;

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Show QR code to open the campus navigation system"
                className="shrink-0 rounded-lg border border-white/30 bg-white/10 px-2 py-2 text-xs font-semibold text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/70 sm:px-3"
            >
                <span className="sm:hidden">QR</span>
                <span className="hidden sm:inline">Share QR</span>
            </button>

            {isOpen && (
                <div
                    className="fixed inset-0 z-[2000] flex items-center justify-center bg-slate-950/60 p-4"
                    onClick={() => setIsOpen(false)}
                >
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="system-qr-title"
                        className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4 text-left">
                            <div>
                                <h2
                                    id="system-qr-title"
                                    className="text-lg font-bold text-slate-900"
                                >
                                    Open GNC Campus Locator
                                </h2>
                                <p className="mt-1 text-sm text-slate-600">
                                    Scan this code with your phone camera.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close QR code"
                                className="rounded-lg px-2 py-1 text-lg text-slate-500 hover:bg-slate-100"
                            >
                                ×
                            </button>
                        </div>

                        <div className="mx-auto mt-5 w-fit rounded-xl border border-slate-200 bg-white p-3">
                            <QRCodeSVG
                                value={systemUrl}
                                size={220}
                                level="M"
                                includeMargin
                                title="QR code linking to the GNC Campus Locator"
                            />
                        </div>

                        <p className="mt-4 break-all text-xs text-slate-500">
                            {systemUrl}
                        </p>

                        {isLocalhost && (
                            <p className="mt-3 rounded-lg bg-amber-50 p-3 text-left text-xs leading-relaxed text-amber-900">
                                This address uses localhost and cannot be opened
                                on another device. For local testing, open the
                                Network URL shown by the Vite server, then scan
                                its QR code.
                            </p>
                        )}
                        {isInsecureOrigin && (
                            <p className="mt-3 rounded-lg bg-amber-50 p-3 text-left text-xs leading-relaxed text-amber-900">
                                This HTTP address can open the system, but
                                browsers require HTTPS to provide GPS location
                                on other devices. Use the deployed HTTPS address
                                for live navigation.
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="mt-5 w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
                        >
                            Close
                        </button>
                    </section>
                </div>
            )}
        </>
    );
}
