import { defineConfig } from "vite-plus";

const generatedPaths = [
	"node_modules/**",
	".next/**",
	"out/**",
	"build/**",
	"dist/**",
	"coverage/**",
	".agents/**",
	".tmp/**",
	"next-env.d.ts",
];

export default defineConfig({
	resolve: {
		tsconfigPaths: true,
	},
	fmt: {
		ignorePatterns: [...generatedPaths, "skills-lock.json"],
		useTabs: true,
		singleQuote: false,
		sortImports: true,
		sortTailwindcss: {
			stylesheet: "./app/globals.css",
			functions: ["clsx", "cn", "cva"],
			preserveDuplicates: false,
		},
		sortPackageJson: true,
	},
	lint: {
		ignorePatterns: generatedPaths,
		jsPlugins: [
			{
				name: "vite-plus",
				specifier: "vite-plus/oxlint-plugin",
			},
		],
		rules: {
			"vite-plus/prefer-vite-plus-imports": "error",
		},
		options: {
			typeAware: true,
			typeCheck: true,
		},
	},
});
