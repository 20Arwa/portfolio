import { Globe, GraduationCap } from "lucide-react"
import { getTranslations } from "next-intl/server"
import AnimatedSection from "./animation/AnimatedSection";

const About = async () => {
    const text = await getTranslations("About")

    return (
        <AnimatedSection className="section-container bg-background" id="about">
            <h2 className="title">{text("title")}</h2>
            <div className="flex flex-col sm:flex-row gap-12">
                <div className="sm:w-1/2 space-y-5 relative after:hidden sm:after:block after:absolute after:h-full after:w-0.5 after:bg-secondary after:top-0 after:-inset-e-5">
                    <p>{text("des1")}</p>
                    <p>{text("des2")}</p>
                </div>
                <div className="space-y-3 sm:space-y-5">
                    <div className="">
                        <div className="flex items-center gap-1 text-secondary">
                            <GraduationCap size={20}></GraduationCap>
                            <h3 className="text-lg font-bold">{text("education")}</h3>
                        </div>
                        <p>{text("degree")}</p>
                        <p>{text("honors")}</p>
                        <p>{text("gpa")}</p>
                    </div>
                    <div>
                        <div className="flex items-center gap-1 text-secondary">
                            <Globe size={18}></Globe>
                            <h3 className="text-lg font-bold">{text("languages")}</h3>
                        </div>
                        <ul>
                            <li>{text("arabic")}</li>
                            <li>{text("english")}</li>
                        </ul>
                    </div>
                </div>
            </div>
        </AnimatedSection>
    )
}

export default About