# Graphics compatibility

Node 24.1.0, npm 11.2.0 and package-lock.json are authoritative. No repository npm overrides or AGENTS.md were found. npm ls completed without invalid peers. React and ReactDOM each resolve once at 18.3.1. TypeScript 5.9.3, Vite 5.4.21 and @types/react 18.3.28 remain in place.

| Dependency | Initial | Decision |
| --- | --- | --- |
| three and @types/three | 0.188.0 | Keep matching revision 188 |
| @react-three/fiber | 8.18.0 | Keep the installed React 18 renderer |
| @react-three/drei | 9.122.0 | Remove this unused direct dependency |
| stats-gl | 2.4.2 | Removed with Drei, including its private Three 0.170.0 dependency |
| GSAP and Framer Motion | 3.15.1 and 12.34.3 | Keep existing installation. Use the native scroll scheduler instead of another scroll plugin. |
| Zustand | 5.1.1 plus transitive 4.5.7 and 3.7.2 | Retain Fiber's own store. No additional global React store. |
| postprocessing and @react-three/postprocessing | absent | No pass chain required |

The nested renderer revision was an isolation and bundle risk, not a reported npm peer failure. No Drei imports existed. npm explain confirmed stats-gl came only from Drei. Offline npm removal pruned 44 packages. The lock now has a single Three runtime and matching declarations. No forced install or upgrade. Node imports of Fiber and Three succeeded. A CommonJS deprecation notice from the Node probe does not apply to the browser's ESM path.

The installed MIT packages declare React >=18 and <19 and Three >=0.133 for Fiber. This matches the [official pairing guide](https://r3f.docs.pmnd.rs/getting-started/installation). Use the [demand renderer](https://r3f.docs.pmnd.rs/advanced/scaling-performance) with [WebGL 2](https://threejs.org/docs/pages/WebGLRenderer.html). The proof must still exercise the installed declarations, runtime and GPU in a browser.

Before visual edits, the original checks passed both type configurations, 17 Node tests and 16 export tests. Lint reported eight existing Fast Refresh warnings. The local Vite dev server loaded all seven routes after pruning. The new baseline export passed all 16 checks.
