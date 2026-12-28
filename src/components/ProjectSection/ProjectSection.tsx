
import { useNavigate } from "react-router-dom";
import { projects } from "./projects-array";
import { useLanguage } from "../language/LanguageContext";

const ProjectSection = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      className="py-24 px-4 bg-secondary/30 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">

        {/* Title */}
        <h2 className="text-xl md:text-3xl font-bold mb-4 text-center">
          <span>{t("featuredProjects").split(" ")[0]}</span>{" "}
          <span className="text-primary">
            {t("featuredProjects").split(" ")[1]}
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          {t("projectsSubtitle")}
        </p>

        {/* 3D Project Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => navigate(`/projects/${project.id}`)}
              aria-label={`View ${project.title} project details`}
              className="group text-left w-full outline-none"
            >

              {/* 3D Card */}
              <div className="project-card-3d">

                <div className="project-card-inner relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">

                  {/* Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Project Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">

                    <h3 className="text-white text-xl font-bold">
                      {t(project.title)}
                    </h3>

                    <p className="text-white/80 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      View Project
                    </p>

                  </div>

                  {/* 3D Shine */}
                  <div className="project-shine absolute inset-0 pointer-events-none" />

                </div>
              </div>

            </button>
          ))}

        </div>

      </div>
    </section>
  );
};

export default ProjectSection;
