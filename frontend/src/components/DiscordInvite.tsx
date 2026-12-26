import type { MouseEvent } from "react";

export const DISCORD_INVITE_URL = "https://discord.gg/p2HQH6jUbf";
export const DISCORD_INVITE_LOGO_SRC = "/Discord-Symbol-Blurple.svg";

interface DiscordInviteButtonProps {
  className?: string;
  href?: string;
  label?: string;
  onInviteClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export function DiscordInviteButton({
  className,
  href = DISCORD_INVITE_URL,
  label = "JOIN HERE",
  onInviteClick
}: DiscordInviteButtonProps) {
  return (
    <a
      className={["discord-invite-button", className ?? ""].filter(Boolean).join(" ")}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onInviteClick}
    >
      <img src={DISCORD_INVITE_LOGO_SRC} alt="" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
