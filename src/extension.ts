import * as vscode from "vscode";
import { registerAllCommands } from "./commands";
import { CurlCodeLensProvider } from "./codelens/curl-codelens-provider";

export function activate(context: vscode.ExtensionContext): void {
  // Register all text processing commands (11 commands)
  registerAllCommands(context);

  // Register CurlCodeLensProvider for all file types
  const curlCodeLensProvider = new CurlCodeLensProvider();
  const codeLensDisposable = vscode.languages.registerCodeLensProvider(
    "*",
    curlCodeLensProvider
  );
  context.subscriptions.push(codeLensDisposable);

  // Register the runCurl command
  CurlCodeLensProvider.registerRunCurlCommand(context);
}

export function deactivate(): void {
  // No cleanup needed
}
