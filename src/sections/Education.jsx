import { ExternalLink } from "lucide-react";

const educationList = [
    {
        level: "college",
        degree: "MBA/PGDM – Business Analytics and AI",
        institute: "Great Lakes Institute of Management",
        year: "Aug 2025 – Present",
        score: "Pursuing",
    },
    {
        level: "college",
        degree: "B.Tech – Computer Science & Engineering",
        institute: "SRM Institute of Science and Technology",
        year: "Jul 2019 – May 2023",
        score: "88.3%",
    },
    {
        level: "High School",
        degree: "Higher Secondary (PCM)",
        institute: "SNMSSS School",
        year: "2017 – 2019",
        score: "85.8%",
    },
    // Later you can add school here
];

const certifications = [
    {
        title: "Certified Full Stack Development with AI Tools",
        provider: "GUVI, IIT-M Pravartak",
        year: "2025",
        href: "https://drive.google.com/file/d/1qq7V533xfWbC8JqCCblfUAQqVWPi2ri0/view?usp=drive_link",
    },
    {
        title: "100 Days of Code: Python Bootcamp",
        provider: "Udemy",
        year: "2024",
        href: "https://drive.google.com/file/d/1KWw6WM6llaZVg3JyeBS_ydwPSlFs-_wM/view?usp=drive_link",
    },
    {
        title: "Java Full Stack Development",
        provider: "Edubridge",
        year: "2023",
        href: "https://drive.google.com/file/d/13Btrfh-x0Q88svdMDij9MllfW6GnJSuq/view?usp=drive_link",
    },
];


export const Education = () => {
    return (
        <section id="education" className="py-32 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                    Education
                </span>

                <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-12 text-secondary-foreground">
                    Academic Background
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {educationList.map((edu, idx) => (
                        <div
                            key={idx}
                            className={`glass rounded-2xl p-6 border animate-fade-in ${edu.level === "college"
                                ? "border-primary/40"
                                : "border-border/40 opacity-80"
                                }`}
                        >
                            <h3
                                className={`font-semibold ${edu.level === "college"
                                        ? "text-xl text-white"
                                        : "text-lg text-muted-foreground"
                                    }`}
                            >
                                {edu.degree}
                            </h3>
                            <p className="text-muted-foreground">{edu.institute}</p>
                            <p className="text-muted-foreground">{edu.year}</p>
                            <p className="mt-2 font-medium text-primary">
                                {edu.score}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-16">
                    <h3 className="text-2xl font-semibold mb-6 text-secondary-foreground">Courses & Certifications</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        {certifications.map((certification) => (
                            <a
                                key={certification.title}
                                href={certification.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${certification.title} certificate (opens in a new tab)`}
                                className="group glass rounded-2xl p-6 border border-primary/30 text-muted-foreground transition-all hover:border-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                <span className="flex items-start justify-between gap-4">
                                    <span>
                                        <span className="block font-semibold text-foreground">{certification.title}</span>
                                        <span className="mt-2 block text-sm">{certification.provider} · {certification.year}</span>
                                    </span>
                                    <ExternalLink className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                                </span>
                                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
                                    View certificate
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>

    );
};

