import Image from "next/image";

interface TeamMember {
  id: number;
  nome: string;
  cargo: string;
  disciplina?: string;
  foto: string;
  bio: string;
  categoria?: string;
}

export default function TeamCard({ member }: { member: TeamMember }) {
  const hasDisciplina = member.disciplina && member.disciplina.trim().length > 0;

  return (
    <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
      <div className="relative w-28 h-28 rounded-full overflow-hidden mb-4 ring-2 ring-brand-light group-hover:ring-brand-accent transition-all">
        <Image
          src={member.foto}
          alt={member.nome}
          fill
          sizes="112px"
          className="object-cover"
        />
      </div>
      <h3 className="font-bold text-brand-dark text-base">{member.nome}</h3>
      {hasDisciplina ? (
        <>
          <p className="text-brand-accent text-sm font-semibold mt-0.5">
            {member.disciplina}
          </p>
          <p className="text-gray-400 text-xs mt-0.5">{member.cargo}</p>
        </>
      ) : (
        <p className="text-brand-accent text-sm font-semibold mt-0.5">
          {member.cargo}
        </p>
      )}
      <p className="text-gray-600 text-sm mt-3 leading-relaxed">{member.bio}</p>
    </div>
  );
}
