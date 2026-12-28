import photo from "@/app/founder.jpg";
import { founder } from "@/content/site";

export function FounderPhoto() {
  return (
    <img className="founder-photo" src={photo.src} alt={founder.photo} width={330} height={400} />
  );
}

export function FounderLinks() {
  return (
    <p className="job-links">
      {founder.links.map((l) => (
        <a key={l.href} href={l.href}>
          {l.label}
        </a>
      ))}
    </p>
  );
}
