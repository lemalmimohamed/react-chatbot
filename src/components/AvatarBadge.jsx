import { ariaAvatar, getAvatarPreset } from "../data/avatarPresets";

export function AvatarBadge({ avatarId = "nova", size = "md", aria = false }) {
  const avatar = aria ? ariaAvatar : getAvatarPreset(avatarId);

  return (
    <span
      className={`avatar-badge avatar-${size}`}
      style={{
        "--avatar-gradient": avatar.gradient,
        "--avatar-ring": avatar.ring,
      }}
      aria-label={avatar.label}
      title={avatar.label}
    >
      <span>{avatar.symbol}</span>
    </span>
  );
}
