/**
 * Minimal typing for import.meta.glob, used by the locale fixture runner.
 * Vite ships fuller types, but vite is only a transitive dependency of vitest
 * here, so its install location is not stable enough to reference directly.
 */
interface ImportMeta {
	glob<M = unknown>(pattern: string, options?: { eager?: true }): Record<string, M>;
}
