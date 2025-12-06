import React from "react";

const About: React.FC = () => {
    return (
        <section id="about" className="py-32 border-t border-zinc-900">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid md:grid-cols-2 gap-20 items-end mb-24">
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
                        Harga Murah<br />
                        <span className="text-zinc-400">Hasil Maksimal.</span>
                    </h2>
                    <p className="text-zinc-400 text-lg leading-relaxed">
                        Kami fokus menyediakan dua layanan inti yang paling
                        dibutuhkan bisnis saat ini: <b>Bot WhatsApp</b> untuk
                        otomatisasi balasan chat 24 jam, dan{" "}
                        <b>Website Simple</b> untuk branding yang profesional
                        tanpa fitur yang membingungkan.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-zinc-900 pt-12">
                    {[
                        { label: "Layanan Bot", value: "30+" },
                        { label: "Web Rilis", value: "5+" },
                        { label: "Uptime", value: "-" },
                        { label: "Dukungan", value: "24/7" }
                    ].map((stat, idx) => (
                        <div key={idx}>
                            <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">
                                {stat.value}
                            </h3>
                            <p className="text-sm text-zinc-600 uppercase tracking-widest font-medium">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
