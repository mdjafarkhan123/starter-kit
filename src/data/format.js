/**
 * format.js
 * Small helpers that turn data lists and counts into words for the copy files.
 */

// "Springfield", "Springfield and Salem", "Springfield, Salem and Decatur".
export const listWords = (items) =>
    items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

// 3 → "Three"; counts above twelve stay digits. `lower` gives "three".
const words = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
export const countWord = (count, lower = false) => {
    const word = words[count] ?? String(count);
    return lower ? word.toLowerCase() : word;
};
