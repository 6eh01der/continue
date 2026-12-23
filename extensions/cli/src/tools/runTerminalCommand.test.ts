import fs from "fs";
import os from "os";
import path from "path";

import { backgroundJobService } from "../services/BackgroundJobService.js";
import { backgroundSignalManager } from "../util/backgroundSignalManager.js";

import {
  isRunningInWsl,
  runCommandInBackground,
  runTerminalCommandTool,
} from "./runTerminalCommand.js";

describe("runTerminalCommandTool", () => {
  const isWindows = process.platform === "win32";
  const isMac = process.platform === "darwin";
  const isLinux = process.platform === "linux";
  const originalMaxOutputBytes = process.env.CONTINUE_CLI_BASH_MAX_OUTPUT_BYTES;
  const originalMaxOutputChars = process.env.CONTINUE_CLI_BASH_MAX_OUTPUT_CHARS;
  const originalMaxOutputLines = process.env.CONTINUE_CLI_BASH_MAX_OUTPUT_LINES;

  afterEach(() => {
    restoreEnv("CONTINUE_CLI_BASH_MAX_OUTPUT_BYTES", originalMaxOutputBytes);
    restoreEnv("CONTINUE_CLI_BASH_MAX_OUTPUT_CHARS", originalMaxOutputChars);
    restoreEnv("CONTINUE_CLI_BASH_MAX_OUTPUT_LINES", originalMaxOutputLines);
  });

  function restoreEnv(name: string, value: string | undefined) {
    if (value === undefined) {
      delete process.env[name];
    } else {
      process.env[name] = value;
    }
  }

  function setTerminalOutputLimit(maxBytes: number) {
    process.env.CONTINUE_CLI_BASH_MAX_OUTPUT_BYTES = String(maxBytes);
    process.env.CONTINUE_CLI_BASH_MAX_OUTPUT_LINES = "1000000";
  }

  function nodeCommand(script: string): string {
    return `node -e "${script}"`;
  }

  function outputByteLength(output: string): number {
    return Buffer.byteLength(output, "utf8");
  }

  describe("basic platform-specific terminal execution", () => {
    it("should execute a simple echo command", async () => {
      let command: string;
      let expectedOutput: string;

      if (isWindows) {
        command = 'Write-Output "hello world"';
        expectedOutput = "hello world";
      } else {
        command = 'echo "hello world"';
        expectedOutput = "hello world";
      }

      const result = await runTerminalCommandTool.run({ command });
      expect(result.trim()).toBe(expectedOutput);
    });

    it("reports nonzero exits even when only stdout is written", async () => {
      const command = isWindows
        ? 'Write-Output "Order check finished."; exit 7'
        : 'echo "Order check finished."; exit 7';
      const result = await runTerminalCommandTool.run({ command });
      expect(result).toContain("Order check finished.");
      expect(result).toContain("exit code 7");
    });

    it("reports silent nonzero exits", async () => {
      const result = await runTerminalCommandTool.run({ command: "exit 1" });
      expect(result).toContain("exit code 1");
    });

    it("preserves stdout when rejecting a command with stderr", async () => {
      const command = isWindows
        ? 'Write-Output "first"; [Console]::Error.WriteLine("second"); exit 2'
        : "echo first; echo second >&2; exit 2";
      await expect(runTerminalCommandTool.run({ command })).rejects.toMatch(
        /exit code 2[\s\S]*first[\s\S]*second/,
      );
    });

    it("should get current directory", async () => {
      let command: string;

      if (isWindows) {
        command = "Get-Location | Select-Object -ExpandProperty Path";
      } else {
        command = "pwd";
      }

      const result = await runTerminalCommandTool.run({ command });

      if (isWindows) {
        // Windows paths like C:\path\to\dir
        expect(result.trim()).toMatch(/^[A-Za-z]:\\.*/);
      } else {
        // Unix paths like /path/to/dir
        expect(result.trim()).toMatch(/^\/.*$/);
      }
    });

    it("should list directory contents", async () => {
      let command: string;

      if (isWindows) {
        command = "Get-ChildItem | Select-Object -ExpandProperty Name";
      } else {
        command = "ls";
      }

      const result = await runTerminalCommandTool.run({ command });
      // Should return some directory content (not empty)
      expect(result.length).toBeGreaterThan(0);
    });

    it("should handle command that produces version info", async () => {
      // Node.js should be available on all platforms in CI
      const command = "node --version";
      const result = await runTerminalCommandTool.run({ command });

      // Should contain version number (starts with v)
      expect(result.trim()).toMatch(/^v\d+\.\d+\.\d+/);
    });
  });

  describe("basic error handling", () => {
    it("should handle non-existent commands", async () => {
      const command = "definitely-not-a-real-command-xyz123";

      await expect(runTerminalCommandTool.run({ command })).rejects.toMatch(
        /Error \(exit code|Command timed out|not found|not recognized/,
      );
    });

    it("should reject on non-zero exit code even with empty stderr", async () => {
      const command = "exit 42";

      await expect(runTerminalCommandTool.run({ command })).rejects.toMatch(
        /Error \(exit code 42\)/,
      );
    });
  });

  describe("output truncation", () => {
    it("should return small output unchanged", async () => {
      setTerminalOutputLimit(512);

      const result = await runTerminalCommandTool.run({
        command: nodeCommand("process.stdout.write('small output')"),
      });

      expect(result).toBe("small output");
    });

    it("should truncate large stdout to a bounded head and tail with an elision marker", async () => {
      const maxBytes = 512;
      setTerminalOutputLimit(maxBytes);

      const result = await runTerminalCommandTool.run({
        command: nodeCommand(
          "process.stdout.write('HEAD-' + 'A'.repeat(100000) + '-TAIL')",
        ),
      });

      expect(outputByteLength(result)).toBeLessThanOrEqual(maxBytes);
      expect(result).toContain("HEAD-");
      expect(result).toContain("-TAIL");
      expect(result).toContain("terminal_output_truncated");
      expect(result).toMatch(/omitted_bytes=\d+/);
      expect(result).toContain("bytes dropped");
    });

    it("should not truncate output exactly at the byte limit", async () => {
      const maxBytes = 256;
      setTerminalOutputLimit(maxBytes);

      const result = await runTerminalCommandTool.run({
        command: nodeCommand(`process.stdout.write('B'.repeat(${maxBytes}))`),
      });

      expect(outputByteLength(result)).toBe(maxBytes);
      expect(result).not.toContain("terminal_output_truncated");
    });

    it("should truncate output one byte over the byte limit", async () => {
      const maxBytes = 256;
      setTerminalOutputLimit(maxBytes);

      const result = await runTerminalCommandTool.run({
        command: nodeCommand(
          `process.stdout.write('C'.repeat(${maxBytes + 1}))`,
        ),
      });

      expect(outputByteLength(result)).toBeLessThanOrEqual(maxBytes);
      expect(result).toContain("terminal_output_truncated");
      expect(result).toMatch(/omitted_bytes=\d+/);
    });

    it("should cap failing command stderr before rejecting", async () => {
      const maxBytes = 512;
      setTerminalOutputLimit(maxBytes);

      try {
        await runTerminalCommandTool.run({
          command: nodeCommand(
            // Write synchronously so the full payload (including the tail marker)
            // is flushed before process.exit; an async write races the exit and is
            // truncated on macOS/Windows.
            "require('fs').writeSync(2, 'ERR-' + 'E'.repeat(100000) + '-FAIL_TAIL'); process.exit(2)",
          ),
        });
        throw new Error("Expected command to fail");
      } catch (error) {
        const result = String(error);
        expect(outputByteLength(result)).toBeLessThanOrEqual(maxBytes);
        // The large stderr write races with process.exit(2): on macOS/Windows the
        // pipe can tear down (SIGPIPE) before the requested code is recorded, so the
        // observed exit code is platform-dependent. This test asserts stderr capping,
        // not the exact code, so match any non-zero exit-code error.
        expect(result).toMatch(/Error \(exit code \d+\):/);
        expect(result).toContain("ERR-");
        expect(result).toContain("-FAIL_TAIL");
        expect(result).toContain("terminal_output_truncated");
        expect(result).toMatch(/omitted_bytes=\d+/);
      }
    });

    it("should cap assembled stdout and stderr output", async () => {
      const maxBytes = 512;
      setTerminalOutputLimit(maxBytes);

      const result = await runTerminalCommandTool.run({
        command: nodeCommand(
          "process.stdout.write('OUT-' + 'O'.repeat(100000)); process.stderr.write('ERR-' + 'E'.repeat(100000) + '-TAIL')",
        ),
      });

      expect(outputByteLength(result)).toBeLessThanOrEqual(maxBytes);
      expect(result).toContain("OUT-");
      expect(result).toContain("-TAIL");
      expect(result).toContain("terminal_output_truncated");
    });
  });

  describe("platform-specific features", () => {
    if (isWindows) {
      it("should work with Windows commands", async () => {
        const result = await runTerminalCommandTool.run({
          command: "Write-Output $env:OS",
        });
        expect(result.trim()).toBe("Windows_NT");
      });
    }

    if (isMac) {
      it("should work with macOS commands", async () => {
        const result = await runTerminalCommandTool.run({
          command: "uname -s",
        });
        expect(result.trim()).toBe("Darwin");
      });
    }

    if (isLinux) {
      it("should work with Linux commands", async () => {
        const result = await runTerminalCommandTool.run({
          command: "uname -s",
        });
        expect(result.trim()).toBe("Linux");
      });
    }
  });

  describe("WSL detection", () => {
    it("should cache the WSL detection result", () => {
      const firstResult = isRunningInWsl();
      const secondResult = isRunningInWsl();
      expect(firstResult).toBe(secondResult);
    });

    if (!isLinux) {
      it("should return false on non-Linux platforms", () => {
        expect(isRunningInWsl()).toBe(false);
      });
    }
  });

  describe("cleanup when the command does not finish", () => {
    const previousTimeout = process.env.TEST_TERMINAL_TIMEOUT;

    afterEach(() => {
      if (previousTimeout === undefined) {
        delete process.env.TEST_TERMINAL_TIMEOUT;
      } else {
        process.env.TEST_TERMINAL_TIMEOUT = previousTimeout;
      }
      backgroundSignalManager.removeAllListeners("backgroundRequested");
      backgroundJobService.killAllJobs();
    });

    it("drops the background listener after an idle timeout", async () => {
      process.env.TEST_TERMINAL_TIMEOUT = "300";
      const before = backgroundSignalManager.listenerCount(
        "backgroundRequested",
      );
      const command =
        process.platform === "win32" ? "Start-Sleep -Seconds 30" : "sleep 30";

      const result = await runTerminalCommandTool.run({ command });

      expect(result).toContain("timed out");
      expect(backgroundSignalManager.listenerCount("backgroundRequested")).toBe(
        before,
      );
    });

    it("stops the command when the background job limit is already full", async () => {
      if (process.platform === "win32") {
        return;
      }

      const marker = path.join(
        os.tmpdir(),
        `cn-bash-cap-${process.pid}-${Date.now()}`,
      );
      process.env.TEST_TERMINAL_TIMEOUT = "20000";
      let pid = 0;
      try {
        for (let i = 0; i < 5; i++) {
          const started = runCommandInBackground("sleep 60");
          expect(started.success).toBe(true);
        }

        const runPromise = runTerminalCommandTool.run({
          command: `sh -c 'echo $$ > ${marker}; exec sleep 60'`,
        });
        await waitForFile(marker, 15000);
        pid = Number(fs.readFileSync(marker, "utf8").trim());

        backgroundSignalManager.signalBackground();
        const result = await runPromise;

        expect(result).toContain("job limit");
        expect(result).not.toContain("continues in foreground");
        await waitUntil(() => !isAlive(pid), 2000);
        expect(isAlive(pid)).toBe(false);
      } finally {
        if (pid && isAlive(pid)) {
          try {
            process.kill(pid, "SIGKILL");
          } catch {
            // already exited
          }
        }
        fs.rmSync(marker, { force: true });
      }
    });
  });
  
  describe.skipIf(process.platform === "win32")(
    "background and detached child cleanup (#12699)",
    () => {
      // These reproduce the hang: shell exits while a grandchild keeps inherited
      // stdio open. Resolving on process "exit" (not "close") is required.
      it("completes when a background child keeps stdio open", async () => {
        const started = Date.now();
        const result = await runTerminalCommandTool.run({
          command: "sleep 30 >/dev/null 2>&1 & echo DONE",
          timeout: 15,
        });
        const elapsedMs = Date.now() - started;
        expect(result).toContain("DONE");
        // Must not wait for the background sleep (would be ~30s on close-based wait).
        expect(elapsedMs).toBeLessThan(10000);
      }, 20000);

      it("completes for a detached nohup child that writes a pid file", async () => {
        const started = Date.now();
        const result = await runTerminalCommandTool.run({
          command:
            'PIDFILE=$(mktemp); (sleep 30 >/dev/null 2>&1 & echo $! > "$PIDFILE"); cat "$PIDFILE"; echo DONE',
          timeout: 15,
        });
        const elapsedMs = Date.now() - started;
        expect(result).toContain("DONE");
        expect(elapsedMs).toBeLessThan(10000);
      }, 20000);
    },
  );
});

function isAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

async function waitForFile(file: string, timeoutMs: number): Promise<void> {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (fs.existsSync(file)) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error(`timed out waiting for ${file}`);
}

async function waitUntil(
  predicate: () => boolean,
  timeoutMs: number,
): Promise<void> {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (predicate()) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}
