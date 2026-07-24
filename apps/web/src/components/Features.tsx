'use client';

export default function Features() {
  return (
    <section className="bg-[#E8F2F7] py-3">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-4 md:gap-8 flex-wrap">
          <span className="font-bold text-sm md:text-base text-[#004861]">+ 20 Especialidades</span>
          <span className="text-[#004861]/40 text-base hidden sm:inline">•</span>
          <span className="font-bold text-sm md:text-base text-[#004861]">Atendimento Ágil</span>
          <span className="text-[#004861]/40 text-base hidden sm:inline">•</span>
          <span className="font-bold text-sm md:text-base text-[#004861]">Preços Acessíveis</span>
        </div>
      </div>
    </section>
  );
}
