
import { useState } from "react";
import { cn } from "../../lib/utils";
import { skills } from "./skillarray";
import { useLanguage } from "../language/LanguageContext";

import {
  Code2,
  Server,
  Wrench,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const categories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Code2,
    description: "Building modern and interactive user interfaces",
  },
  {
    id: "backend",
    label: "Backend",
    icon: Server,
    description: "Developing APIs and server-side applications",
  },
  {
    id: "tools",
    label: "Tools",
    icon: Wrench,
    description: "Tools and workflows for efficient development",
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");
  const { t } = useLanguage();

  const activeItem = categories.find(
    (category) => category.id === activeCategory
  );

  const filteredSkills = skills.filter(
    (skill) => skill.category.toLowerCase() === activeCategory
  );

  const ActiveIcon = activeItem.icon;

  return (
    <section
      id="skills"
      className="relative py-24 px-4 overflow-hidden bg-secondary/20"
    >
      {/* Background Decoration */}
      <div className="absolute top-20 left-[-100px] w-72 h-72 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-[-100px] w-72 h-72 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10 mx-auto max-w-6xl">

        {/* Section Header */}
        <div className="text-center mb-14">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-5">
            <Sparkles size={15} />
            My Technical Stack
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("mySkills")}
          </h2>

          <p className="max-w-xl mx-auto text-muted-foreground leading-7">
            Technologies and tools I use to build scalable,
            modern, and user-friendly web applications.
          </p>

        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-10">

          <div className="inline-flex flex-wrap justify-center gap-2 p-2 rounded-2xl border border-border/60 bg-card/70 backdrop-blur-sm">

            {categories.map((category) => {
              const Icon = category.icon;

              const count = skills.filter(
                (skill) =>
                  skill.category.toLowerCase() === category.id
              ).length;

              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  <Icon size={17} />

                  <span>{t(category.label)}</span>

                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}

          </div>

        </div>

        {/* Active Category Info */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

          <div className="flex items-center gap-3">

            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 text-primary">
              <ActiveIcon size={22} />
            </div>

            <div>
              <h3 className="font-bold text-lg">
                {t(activeItem.label)}
              </h3>

              <p className="text-sm text-muted-foreground">
                {activeItem.description}
              </p>
            </div>

          </div>

          <span className="text-sm text-muted-foreground">
            {filteredSkills.length} Technologies
          </span>

        </div>

        {/* Skills Grid */}
        <div
          key={activeCategory}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >

          {filteredSkills.map((skill, index) => (
            <div
              key={`${skill.name}-${index}`}
              className="group relative flex items-center gap-3 p-4 rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
            >

              {/* Skill Icon */}
              <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-secondary text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <Code2 size={19} />
              </div>

              {/* Skill Name */}
              <div className="min-w-0 flex-1">
                <h4 className="text-sm sm:text-base font-semibold text-foreground truncate">
                  {skill.name}
                </h4>
              </div>

              {/* Hover Icon */}
              <ArrowUpRight
                size={16}
                className="flex-shrink-0 text-muted-foreground/40 transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1 group-hover:translate-x-1"
              />

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-4 right-4 h-[2px] bg-primary scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 rounded-full" />

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
