import Image from "next/image";
import logoImage from "../../public/logo-ti-renovations.jpeg";

export default function TiLogo() {
  return (
    <div className="inline-flex flex-col items-center">
      <div className="h-16 overflow-hidden">
        <Image
          src={logoImage}
          alt="Ti Renovations"
          className="h-24 w-auto object-cover object-top mix-blend-lighten contrast-150 brightness-150"
        />
      </div>
      <span className="text-[6.5px] tracking-[0.12em] text-zinc-300 font-semibold uppercase leading-tight mt-1">
        CONSEILS | ÉTUDES | RÉALISATIONS
      </span>
      <span className="text-[6.5px] tracking-[0.22em] text-[#E04F44] font-bold uppercase leading-tight mt-0.5">
        PROTECTION INCENDIE
      </span>
    </div>
  );
}
