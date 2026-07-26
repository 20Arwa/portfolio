import { useEffect, useState } from "react";

export function useActiveSection() {
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const sections = [...document.querySelectorAll<HTMLElement>("section[id]")];

        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight * 0.3;

            const isNearBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 100; 

            if (isNearBottom) {
                if (activeSection !== "contact") {
                setActiveSection("contact");

                if (window.location.hash !== "#contact") {
                    history.replaceState(null, "", "#contact");
                }
                }
                return;
            }

            let current = sections[0];

            for (const section of sections) {
                if (scrollPosition >= section.offsetTop) {
                current = section;
                } else {
                break;
                }
            }

            if (current.id !== activeSection) {
                setActiveSection(current.id);

                if (window.location.hash !== `#${current.id}`) {
                history.replaceState(null, "", `#${current.id}`);
                }
            }
            };

        handleScroll(); 

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll);

        return () => {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
        };
    }, [activeSection]);

    return activeSection;
}