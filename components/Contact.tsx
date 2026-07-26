import { getTranslations } from "next-intl/server"
import { contact } from "@/data/contact"
import StaggerAnimation from "./animation/StaggerAnimation";
import HoverFloat from "./animation/HoverFloat";
import AnimatedSection from "./animation/AnimatedSection";

const Contact = async () => {
    const text = await getTranslations("Contact")

    return (
        <AnimatedSection id="contact" className='section-container bg-background-secondary '>
            <h2 className='title'>{text("title")}</h2> 
            <div className="flex justify-center gap-x-5">
                {contact.map((cont, index) => {
                    const Icon = cont.icon
                    return (
                        <StaggerAnimation key={index} index={index} >
                            <HoverFloat className="bg-[linear-gradient(70deg,#A55AEF_0%,#B575F0_50%,#D8B2FF_100%)]
                                hover:bg-[linear-gradient(0deg,#A55AEF_0%,#B575F0_50%,#D8B2FF_100%)] rounded-full">
                            <a href={cont.link} target="_blank" className="block w-full h-full p-2.5">
                                <Icon size={25} color={cont.color} />
                            </a>
                            </HoverFloat>
                        </StaggerAnimation>
                    )
                })}
            </div>
        </AnimatedSection>
    )
}

export default Contact