export const avatarPresets = [
  {
    id: "nova",
    label: "Nova",
    symbol: "N",
    gradient: "linear-gradient(135deg, #2bb0c7 0%, #0c6b74 100%)",
    ring: "#93e3eb",
  },
  {
    id: "pulse",
    label: "Pulse",
    symbol: "P",
    gradient: "linear-gradient(135deg, #f7b267 0%, #e76f51 100%)",
    ring: "#ffd7a8",
  },
  {
    id: "halo",
    label: "Halo",
    symbol: "H",
    gradient: "linear-gradient(135deg, #7bd389 0%, #348f50 100%)",
    ring: "#c8f2cf",
  },
  {
    id: "quartz",
    label: "Quartz",
    symbol: "Q",
    gradient: "linear-gradient(135deg, #7a8cff 0%, #4a4dd8 100%)",
    ring: "#c7d0ff",
  },
  {
    id: "aurora",
    label: "Aurora",
    symbol: "A",
    gradient: "linear-gradient(135deg, #ff7aa2 0%, #b54179 100%)",
    ring: "#ffc4d8",
  },
];

export const ariaAvatar = {
  id: "aria",
  label: "ARIA",
  symbol: "AI",
  gradient: "linear-gradient(135deg, #5cd6d6 0%, #13587e 100%)",
  ring: "#a4edf3",
};

export const getAvatarPreset = (avatarId) =>
  avatarPresets.find((preset) => preset.id === avatarId) ?? avatarPresets[0];
