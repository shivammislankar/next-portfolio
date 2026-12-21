import { simulations } from "@/data";
import { PinContainer } from "./ui/3d-pin";

export const JobSimulations = () => {
  return (
    <section id="simulations" className="py-20">
      <h1 className="heading">
        Job <span className="text-purple">Simulations</span>
      </h1>

      <div className="mt-10 grid w-full grid-cols-1 justify-items-center gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
        {simulations.map(({ id, company, role, platform, issued, link }) => (
          <div
            key={id}
           className="flex h-[24rem] w-full items-center justify-center"
          >
            <PinContainer title={link ? "View" : platform} href={link}>
              <div className="flex h-[17rem] w-[17rem] flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#13162d] p-5 text-left sm:w-[19rem]">

                <div>
                  <h1 className="line-clamp-3 text-lg font-bold">
                    {company}
                  </h1>

                  <p className="mt-1 text-sm text-gray-400">
                    {role}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    Platform: {platform} · {issued}
                  </p>

                  <p className="mt-1 text-xs text-green-400">
                    Completed Simulation
                  </p>
                </div>

                {link && (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-sm text-purple hover:underline"
                  >
                    View Details →
                  </a>
                )}

              </div>
            </PinContainer>
          </div>
        ))}
      </div>
    </section>
  );
};