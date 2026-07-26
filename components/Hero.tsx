"use client"
import { useTranslations  } from "next-intl"
import { Button } from "./ui/button";
import { motion } from "framer-motion"
import AnimatedButton from "./animation/AnimatedButton";
import { ArrowDownToLine, FolderOpen } from "lucide-react";
import { useLocale } from "next-intl";

const Hero = () => {
    const text = useTranslations("Hero")   
    const locale = useLocale() 

    return (
        <section id="home" className="h-screen gradient-hero pt-20">
                <div className="w-full h-full flex items-center sm:justify-center sm:text-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }} 
                    className="space-y-1.5 sm:w-3/5 section-container"
                >
                        <h2 className="text-4xl font-bold">{text("title")}</h2>
                        <h1 className={`text-5xl text-primary font-extrabold my-5 py-1 ${locale === "ar" ? "leading-[1.2]" : ""}`}>{text("sub-title")}</h1>
                        <p className="text-lg">{text("about")}</p>
                        <div className="mt-5 flex gap-2 sm:justify-center text-foreground">
                            <AnimatedButton>
                                <Button asChild variant={"gradient"} className="">
                                    <a href="#projects" className="link-button">
                                        <FolderOpen></FolderOpen>
                                        {text("projects-btn")}
                                    </a>
                                </Button>
                            </AnimatedButton>
                            <AnimatedButton>
                            <Button asChild variant={"gradient"}>
                                <a href="/Arwa-Hussain-Mohammad-CV.pdf" download className="link-button">
                                    <ArrowDownToLine></ArrowDownToLine>
                                    {text("resume-btn")}
                                </a>
                            </Button>
                            </AnimatedButton>
                        </div>
                    </motion.div>
                </div>
        </section>
    )
}

export default Hero