/** Window event that opens the command menu (nav hint, mobile button). */
export const OPEN_COMMANDS = "commands:open";
export const openCommands = () => window.dispatchEvent(new Event(OPEN_COMMANDS));
