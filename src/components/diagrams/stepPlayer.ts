/**
 * stepPlayer: the shared play/pause and step logic behind every animated diagram.
 *
 * A diagram is a <figure> that contains:
 *   - a `.play-toggle` button and an `aria-live` `.readout` element,
 *   - any number of `[data-step="i"]` targets (SVG nodes, step buttons, table rows);
 *     clicking one, or pressing Enter/Space on it, pauses and jumps to step i,
 *   - an `.diagram-details` list whose i-th `<li>` is the text for step i.
 *
 * The player keeps a continuous position `t`, measured in steps along `order`
 * (t = 2.5 means halfway between the 3rd and 4th entries of `order`). It advances
 * `t` while playing and the figure is onscreen, never autoplays under
 * prefers-reduced-motion, and highlights the active step's targets and detail.
 * Each diagram draws its own picture from `onStep` (step changed) and `onFrame`
 * (called every animation frame with `t`, for motion inside a step).
 *
 * Usage, inside a component's <script>:
 *   import { createStepPlayer } from './stepPlayer';
 *   for (const fig of document.querySelectorAll<HTMLElement>('.my-diagram')) {
 *     createStepPlayer(fig, { count: 4, onStep: (i) => draw(fig, i) });
 *   }
 */

export interface StepPlayerOptions {
	/** Number of steps. Step i matches `[data-step="i"]` targets and the i-th details item. */
	count: number;
	/** Milliseconds per step while playing. Defaults to the figure's `data-step-ms`, then 2600. */
	stepMs?: number;
	/** Autoplay order as step indices (may skip or repeat steps). Defaults to 0..count-1. */
	order?: number[];
	/** Called when the active step changes (and once at start). */
	onStep?: (index: number, previous: number) => void;
	/** Called on every animation frame with the continuous position along `order`. */
	onFrame?: (t: number, playing: boolean) => void;
}

export interface StepPlayer {
	jumpTo(index: number): void;
	setPlaying(playing: boolean): void;
	readonly index: number;
	readonly playing: boolean;
}

export const prefersReducedMotion = (): boolean =>
	window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createStepPlayer(fig: HTMLElement, options: StepPlayerOptions): StepPlayer {
	const { count, onStep, onFrame } = options;
	const stepMs = options.stepMs ?? (Number(fig.dataset.stepMs) || 2600);
	const order = options.order && options.order.length > 0 ? options.order : [...Array(count).keys()];
	const targets = [...fig.querySelectorAll<HTMLElement | SVGElement>('[data-step]')];
	const details = [...fig.querySelectorAll<HTMLLIElement>('.diagram-details > li')];
	const toggle = fig.querySelector<HTMLButtonElement>('.play-toggle');
	const readout = fig.querySelector<HTMLElement>('.readout');

	let t = 0;
	let playing = !prefersReducedMotion();
	let visible = true;
	let last: number | null = null;
	let active = -1;
	// A step that is not in `order` can still be shown when the viewer picks it.
	let override: number | null = null;

	const current = () => override ?? order[Math.floor(t) % order.length];

	const render = () => {
		const idx = current();
		if (idx !== active) {
			const previous = active;
			active = idx;
			for (const el of targets) {
				const on = Number(el.dataset.step) === idx;
				el.classList.toggle('active', on);
				if (el instanceof HTMLButtonElement) {
					if (on) el.setAttribute('aria-current', 'step');
					else el.removeAttribute('aria-current');
				}
			}
			details.forEach((d, i) => d.classList.toggle('active', i === idx));
			if (readout) readout.textContent = `Step ${idx + 1} of ${count}`;
			onStep?.(idx, previous);
		}
		onFrame?.(t, playing);
	};

	const frame = (now: number) => {
		if (playing && visible) {
			if (last !== null) t += (now - last) / stepMs;
			last = now;
		} else {
			last = null;
		}
		render();
		requestAnimationFrame(frame);
	};

	const setPlaying = (p: boolean) => {
		playing = p;
		if (p) override = null;
		if (toggle) {
			toggle.textContent = p ? 'Pause' : 'Play';
			toggle.setAttribute('aria-pressed', String(p));
		}
		fig.classList.toggle('paused', !p);
	};

	const jumpTo = (i: number) => {
		setPlaying(false);
		const k = order.indexOf(i);
		if (k >= 0) {
			t = k;
			override = null;
		} else {
			override = i;
		}
		render();
	};

	toggle?.addEventListener('click', () => setPlaying(!playing));
	for (const el of targets) {
		const i = Number(el.dataset.step);
		el.addEventListener('click', () => jumpTo(i));
		el.addEventListener('keydown', (e) => {
			const key = (e as KeyboardEvent).key;
			if (key === 'Enter' || key === ' ') {
				e.preventDefault();
				jumpTo(i);
			}
		});
	}

	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
	}).observe(fig);

	setPlaying(playing);
	render();
	requestAnimationFrame(frame);

	return {
		jumpTo,
		setPlaying,
		get index() {
			return active;
		},
		get playing() {
			return playing;
		},
	};
}
