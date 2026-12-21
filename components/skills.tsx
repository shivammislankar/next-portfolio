import { skillGroups } from "@/data";

export const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <h1 className="heading">
        My <span className="text-purple">skills</span>
      </h1>

      <div className="mt-12 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ id, title, skills }) => (
          <div
            key={id}
            className="rounded-3xl border border-white/[0.1] bg-[#13162d] p-6"
          >
            <h2 className="text-lg font-bold md:text-xl">{title}</h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-[#10132e] px-3 py-2 text-sm text-white-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
