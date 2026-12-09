import { defineConfig, devices } from "@playwright/test";

// 手元で 3100 を別のサーバーが使っているときは VISUAL_APP_PORT で変える（CI は既定値のまま）
const PORT = readPort("VISUAL_APP_PORT", 3100);
const isCI = Boolean(process.env.CI);

// 基準画像は公式イメージの Chromium でだけ作る。
// 手元は tests/visual/docker/run.sh が run-server に繋ぎ（PW_TEST_CONNECT_WS_ENDPOINT）、
// CI はジョブ全体を公式イメージの中で動かす。
const viaRunServer = Boolean(process.env.PW_TEST_CONNECT_WS_ENDPOINT);
const inOfficialImage = process.env.PLAYWRIGHT_BROWSERS_PATH === "/ms-playwright";
if (!viaRunServer && !inOfficialImage) {
  throw new Error("ブラウザは Playwright 公式イメージで動かす。npm run test:visual を使う");
}

export default defineConfig({
  testDir: "./tests/visual",
  // 既定の {-snapshotSuffix} はランナーの OS（手元 darwin / CI linux）になり、名前が揃わない
  snapshotPathTemplate: "{testDir}/__screenshots__/{testFileName}/{projectName}/{arg}{ext}",
  fullyParallel: true,
  forbidOnly: isCI,
  // CI だけ、一時的な遅れで落ちたテストを 1 回だけ再実行する。閾値 0 は変えないので、本当の差分は 2 回とも落ちる。
  // 再実行で通ったテストは flaky としてレポートに残る
  retries: isCI ? 1 : 0,
  workers: isCI ? 2 : undefined,
  // 基準画像は --update-snapshots（npm run test:visual:update）を付けたときだけ書く
  updateSnapshots: "none",
  reporter: isCI
    ? [
        ["list"],
        ["github"],
        ["html", { open: "never" }],
        // ci.yml の visual-summary が、変わった画像と画素数を PR にコメントする材料
        ["json", { outputFile: "test-results/results.json" }]
      ]
    : [["list"], ["html", { open: "never" }]],
  expect: {
    timeout: 10_000,
    // 同じイメージの Chromium なら画素は決定的に揃う。既定の threshold 0.2 だと Tailwind 1 段の色の変化を見逃す
    toHaveScreenshot: { animations: "disabled", caret: "hide", scale: "css", threshold: 0 }
  },
  use: {
    baseURL: `http://localhost:${PORT}`,
    timezoneId: "Asia/Tokyo",
    trace: "retain-on-failure"
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
        deviceScaleFactor: 1
      }
    },
    {
      name: "mobile",
      testIgnore: /(console|status)\.spec\.ts$/,
      use: { ...devices["Pixel 5"], deviceScaleFactor: 1 }
    }
  ],
  webServer: {
    command: `npx next build && npx next start --port ${PORT}`,
    url: `http://localhost:${PORT}/ja`,
    reuseExistingServer: false,
    timeout: 300_000,
    stdout: "ignore",
    stderr: "pipe",
    // .env.local の値を build に取り込ませない（reCAPTCHA のキーは空にする）。
    // GA は ID があるときだけ出るので、ダミーの ID で出してコンソール検査で CSP を確かめる
    // （gtag のスクリプトには fixtures が空の応答を返す）
    env: { NEXT_PUBLIC_GA_ID: "G-TEST", NEXT_PUBLIC_RECAPTCHA_CLIENT_KEY: "" }
  }
});

function readPort(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw === "") return fallback;
  const port = Number(raw);
  if (!/^[1-9]\d*$/.test(raw) || port > 65535) {
    throw new Error(`${name} は 1〜65535 の整数で指定する（今: ${raw}）`);
  }
  return port;
}
