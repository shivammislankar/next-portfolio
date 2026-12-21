import { certifications } from "@/data";
import { PinContainer } from "./ui/3d-pin";

export const Certifications = () => {
  return (
    <section id="certifications" className="py-20">
      <h1 className="heading">
        My <span className="text-purple">Certifications</span>
      </h1>

      <div className="mt-10 grid w-full grid-cols-1 justify-items-center gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map(({ id, title, org, issued, credential_ID, link }) => (
          <div
            key={id}
           className="flex h-[24rem] w-full items-center justify-center"
          >
            <PinContainer title={link ? "Verify" : org} href={link}>
              <div className="flex h-[17rem] w-[17rem] flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#13162d] p-5 text-left sm:w-[19rem]">

                <div>
                  <h1 className="line-clamp-3 text-lg font-bold">
                    {title}
                  </h1>

                  <p className="mt-1 text-sm text-gray-400">
                    {org}
                  </p>

                  {issued && <p className="mt-1 text-xs text-gray-500">Issued {issued}</p>}

                  {credential_ID && (
                    <p className="mt-2 text-xs text-gray-500 break-all">
                      Credential ID: {credential_ID}
                    </p>
                  )}
                </div>

                {link && (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-sm text-purple hover:underline"
                  >
                    View Certificate →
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