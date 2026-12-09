/**
 * Walks rendered instruction DOM nodes to find duration text and replaces matches
 * with interactive TimerWidget elements.
 */
import { setIcon } from "obsidian";
import { getDurationPhrases, matchToSeconds } from "./duration-detect";
import { TimerWidget, TimerOptions } from "./timer-widget";
export type { TimerOptions };

export function processTimerNodes(container: HTMLElement, opts: TimerOptions): void {
	// The lookup and its regex are memoised on the settings string. A global
	// regex remembers lastIndex, so reset it before each text node; this walk is
	// synchronous, so the shared instance cannot be interleaved with another.
	const lookup = getDurationPhrases(opts.durationPhrases);
	const re = lookup.re;
	const walker = activeDocument.createTreeWalker(container, NodeFilter.SHOW_TEXT);
	const toReplace: Array<{ node: Text; matches: RegExpExecArray[] }> = [];

	let node: Node | null;
	while ((node = walker.nextNode())) {
		const text = node as Text;
		// A duration inside link text ("[[10 minute pasta]]") must stay a plain
		// link; a timer button nested in an anchor would fight the link click.
		if (text.parentElement?.closest("a")) continue;
		const content = text.textContent ?? "";
		re.lastIndex = 0;
		if (!re.test(content)) continue;

		re.lastIndex = 0;
		const matches: RegExpExecArray[] = [];
		let m: RegExpExecArray | null;
		while ((m = re.exec(content)) !== null) matches.push(m);
		if (matches.length > 0) toReplace.push({ node: text, matches });
	}

	for (const { node: textNode, matches } of toReplace) {
		const content = textNode.textContent ?? "";
		const frag = createFragment();
		let cursor = 0;

		for (const match of matches) {
			const matchStart = match.index;
			if (matchStart > cursor) {
				frag.appendChild(activeDocument.createTextNode(content.slice(cursor, matchStart)));
			}

			const seconds = matchToSeconds(match, opts.rangeDefault, lookup);
			if (seconds > 0) {
				const btn = createSpan({ cls: "rb-duration-btn", attr: { role: "button", tabindex: "0" } });
				const iconSpan = btn.createSpan({ cls: "rb-duration-icon" });
				setIcon(iconSpan, "timer");
				btn.appendChild(activeDocument.createTextNode(match[0]));
				btn.addEventListener("click", (e) => {
					e.stopPropagation();
					new TimerWidget(btn, seconds, match[0], opts);
				});
				frag.appendChild(btn);
			} else {
				frag.appendChild(activeDocument.createTextNode(match[0]));
			}

			cursor = matchStart + match[0].length;
		}

		if (cursor < content.length) {
			frag.appendChild(activeDocument.createTextNode(content.slice(cursor)));
		}

		textNode.parentNode?.replaceChild(frag, textNode);
	}
}
