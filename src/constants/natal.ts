export const IS_NATAL_THEME = process.env.NEXT_PUBLIC_NATAL === "on";

export const CHAT_ONLINE_ICON = IS_NATAL_THEME
  ? "/assets/img/natal-chat_online_icon.jpeg"
  : "/assets/img/chat_online_icon.png";
