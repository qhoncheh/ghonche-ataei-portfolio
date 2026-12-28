
import { useParams, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ExternalLink,
  Github,
  Code2,
  Layers3,
} from "lucide-react";
import { projects } from "./projects-array";


const ProjectDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find selected project
  const project = projects.find(
    (item) => item.id === Number(id)
  );

  // Project Not Found
  if (!project) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center px-4 bg-background">

        <h2 className="text-3xl font-bold mb-4">
          Project Not Found
        </h2>

        <p className="text-muted-foreground mb-6">
          The project you are looking for does not exist.
        </p>

        <button
          onClick={() => navigate("/#projects")}
          className="cosmic-button flex items-center gap-2"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </button>

      </section>
    );
  }

  return (
    <section className="min-h-screen py-20 px-4 bg-background">

      <div className="container max-w-7xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate("/#projects")}
          className="flex items-center gap-2 mb-12 text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <ArrowLeft size={20} />
          Back to Projects
        </button>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT SIDE - Project Information */}
          <div className="order-2 lg:order-1">

            {/* Project Label */}
            <div className="flex items-center gap-2 text-primary mb-5">

              <Code2 size={18} />

              <span className="text-sm font-semibold uppercase tracking-widest">
                Featured Project
              </span>

            </div>

            {/* About Project */}
            <div className="mb-9">

              <h2 className="text-lg text-left! font-semibold mb-3">
                About This Project
              </h2>

              <p className="text-muted-foreground text-left! leading-8 whitespace-pre-line">
                {project.description || "Project description is not available."}
              </p>

            </div>

            {/* Technologies & Skills */}
            <div className="mb-9">

              <div className="flex items-center gap-2 mb-4">

                <Layers3
                  size={19}
                  className="text-primary"
                />

                <h2 className="text-lg font-semibold">
                  Technologies & Skills
                </h2>

              </div>

              <div className="flex flex-wrap gap-3">

                {project.tags?.length > 0 ? (
                  project.tags.map((tag, index) => (
                    <span
                      key={`${project.id}-${index}`}
                      className="px-4 py-2 rounded-lg border bg-secondary text-sm font-medium"
                    >
                      {tag.trim()}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No technologies available.
                  </p>
                )}

              </div>

            </div>


            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">

              {/* GitHub */}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-lg border hover:bg-secondary transition-colors duration-300"
                >
                  <Github size={18} />
                  View Source Code
                </a>
              )}

            </div>

          </div>


{/* RIGHT SIDE - Project Title & Image */}
<div className="order-1 lg:order-2">

  {/* Project Title */}
  <div className="mb-6">
    <h1 className="text-xl md:text-2xl font-bold leading-tight">
      {project.title}
    </h1>
  </div>

  {/* Project Image */}
  <div className="project-details-image">
    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
      <img
        src={project.image}
        alt={project.title}
        loading="eager"
        className="w-full h-auto max-h-[650px] object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none" />
    </div>
  </div>

  {/* Visit Website Button */}
  {project.demoUrl && project.demoUrl !== "#" && (
    <a
      href={project.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="cosmic-button inline-flex items-center justify-center gap-2 w-fit mt-6"
    >
      Visit Website
      <ExternalLink size={18} />
    </a>
  )}

</div>

        </div>

      </div>

    </section>
  );
};

export default ProjectDetailsPage;
