import { MonogramAvatar } from "@/components/graphics/monogram-avatar";

export function FounderCard({
  name,
  title,
  bio,
}: {
  name: string;
  title: string;
  bio: string;
}) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-hairline bg-paper p-8">
      <MonogramAvatar name={name} />
      <div>
        <h3 className="text-lg font-semibold tracking-tight">{name}</h3>
        <p className="text-sm text-cobalt">{title}</p>
      </div>
      <p className="text-slate leading-relaxed italic">{bio}</p>
    </div>
  );
}
