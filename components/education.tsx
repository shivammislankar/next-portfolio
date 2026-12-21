import { education } from "@/data";

export const Education = () => {
  return (
    <section id="education" className="py-20">
      <h1 className="heading">
        My <span className="text-purple">education</span>
      </h1>

      <div className="mt-12 flex w-full flex-col items-center gap-8">
        {education.map(({ id, degree, school, years, detail }) => (
          <div
            key={id}
            className="w-full max-w-3xl rounded-3xl border border-white/[0.1] bg-[#13162d] p-6 md:p-10"
          >
            <h2 className="text-xl font-bold md:text-2xl">{degree}</h2>
            <p className="mt-2 text-white-100">{school}</p>
            <p className="mt-3 text-sm text-purple">
              {years} · {detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
