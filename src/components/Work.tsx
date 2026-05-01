import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const boxes = document.querySelectorAll(".work-box");
      if (boxes.length === 0) return;
      
      const container = document.querySelector(".work-container");
      if (!container) return;

      const rectLeft = container.getBoundingClientRect().left;
      const rect = boxes[0].getBoundingClientRect();
      const parentWidth = boxes[0].parentElement!.getBoundingClientRect().width;
      
      let padding = parseInt(window.getComputedStyle(boxes[0]).paddingLeft) || 0;
      translateX = rect.width * boxes.length - (rectLeft + parentWidth) + (padding * 2);
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => {
          setTranslateX();
          return `+=${translateX}`;
        },
        scrub: true,
        pin: true,
        id: "work",
        invalidateOnRefresh: true,
      },
    });

    timeline.to(".work-flex", {
      x: () => -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            {
              title: "EquiLens",
              category: "AI Bias Detection",
              tools: "Python, LLMs, NLP, Docker",
              description: "AI Bias Detection & Fairness Auditing Platform with 3-phase pipeline and real-time tracking.",
              image: "/images/equilense.webp"
            },
            {
              title: "SmartBuilder",
              category: "AI Code Generation",
              tools: "Python, LLMs, LangChain, Agents",
              description: "Agentic AI system generating complete software projects with modular architecture.",
              image: "/images/smartbuilder.webp"
            },
            {
              title: "Cold Email Gen",
              category: "Generative AI",
              tools: "LangChain, ChromaDB, RAG",
              description: "AI-Powered Cold Email Generator using RAG pipeline for 40% higher relevance.",
              image: "/images/cold_email.webp"
            }
          ].map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>{project.description}</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
