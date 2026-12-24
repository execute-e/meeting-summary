import type { KeyboardEvent } from "react";

// * Safari ends the composition before keydown, only this legacy code is left
const IME_KEY_CODE = 229;

const isTouchDevice = () => window.matchMedia("(pointer: coarse)").matches;

// * Enter and Ctrl/Cmd + Enter submit, Shift + Enter adds a line
export function isSubmitKey(event: KeyboardEvent): boolean {
  if (event.key !== "Enter" || event.shiftKey) return false;
  // * this Enter picks a word in an input method editor, e.g. a Japanese one
  if (event.nativeEvent.isComposing || event.keyCode === IME_KEY_CODE) {
    return false;
  }
  if (event.ctrlKey || event.metaKey) return true;

  // * a phone keyboard has no Shift + Enter, so there Enter adds a line
  return !isTouchDevice();
}
