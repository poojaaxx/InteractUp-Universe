import { defineConfig } from "@playwright/test";
export default defineConfig({ testDir: "./tests/unit", outputDir: "./tmp/unit-test-results", workers: 1, fullyParallel: false, reporter: "list" });
