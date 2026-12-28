
import { useState } from "react";
import {
  ArrowRight,
  ExternalLink,
  Github,
  ChevronDown,
} from "lucide-react";

import { projects } from "./projects-array";
import { useLanguage } from "../language/LanguageContext";

const ProjectSection = () => {
  const { t } = useLanguage();
  const [expandedProjects, setExpandedProjects] = useState(new Set());

  const toggleProject = (id) => {
    setExpandedProjects((prev) => {
      const next = new Set(prev);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  return (
    <section id="projects" className="py-24 px-4 bg-secondary/30 relative">
      <div className="container mx-auto max-w-6xl">

        {/* Title */}
        <h2 className="text-xl md:text-3xl font-bold mb-4 text-center">
          <span>{t("featuredProjects").split(" ")[0]}</span>{" "}
          <span className="text-primary">
            {t("featuredProjects").split(" ")[1]}
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
          {t("projectsSubtitle")}
        </p>

        {/* Project Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">

          {projects.map((project) => {
            const isExpanded = expandedProjects.has(project.id);

            return (
              <article
                key={project.id}
                className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
              >

                {/* Project Image */}
                <div className="h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Details Toggle Button */}
                <button
                  type="button"
                  onClick={() => toggleProject(project.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`project-details-${project.id}`}
                  className="w-full flex items-center justify-between px-5 py-4 text-sm font-semibold hover:bg-secondary/70 transition-colors"
                >
                  <span>
                    {isExpanded ? "Hide Details" : "View Details"}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Expandable Details */}
                <div
                  id={`project-details-${project.id}`}
                  aria-hidden={!isExpanded}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isExpanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5">

                      {/* Project Title */}
                      <h3 className="text-lg font-semibold mb-3">
                        {t(project.title)}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-6 mb-4">
                        {t(project.description)}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 text-xs border rounded-full bg-secondary text-secondary-foreground"
                          >
                            {t(tag.toLowerCase())}
                          </span>
                        ))}
                      </div>

                      {/* Project Links */}
                      <div className="flex items-center gap-4">

                        
{/* Project Website */}
{project.demoUrl && project.demoUrl !== "#" && (
  <a
    href={project.demoUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-4 break-all"
  >
    <ExternalLink size={15} />
    {project.demoUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
  </a>
)}


                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View GitHub repository"
                            className="text-foreground/80 hover:text-primary transition-colors"
                          >
                            <Github size={20} />
                          </a>
                        )}

                      </div>
                    </div>
                  </div>
                </div>

              </article>
            );
          })}

        </div>

        {/* GitHub Button */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/qhoncheh"
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-button w-fit flex items-center gap-2 mx-auto"
          >
            {t("checkMyGithub")}
            <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default ProjectSection;
