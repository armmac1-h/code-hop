import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    const disposable = vscode.commands.registerCommand('extension.jumpMode', async () => {
        const editor = vscode.window.activeTextEditor;
        
        if (!editor) {
            vscode.window.showErrorMessage('No active text editor');
            return;
        }

        // Get visible content
        const visibleRanges = editor.visibleRanges;
        if (visibleRanges.length === 0) {
            return;
        }

        // Find all words in visible range
        const words: Array<{ position: vscode.Position; word: string }> = [];
        const wordRegex = /\b\w+\b/g;

        for (const range of visibleRanges) {
            for (let line = range.start.line; line <= range.end.line; line++) {
                const lineText = editor.document.lineAt(line).text;
                let match;
                
                while ((match = wordRegex.exec(lineText)) !== null) {
                    const position = new vscode.Position(line, match.index);
                    words.push({
                        position,
                        word: match[0]
                    });
                }
            }
        }

        // Limit to 676 words (26*26)
        const maxWords = 676;
        const limitedWords = words.slice(0, maxWords);

        if (limitedWords.length === 0) {
            vscode.window.showInformationMessage('No words found in visible range');
            return;
        }

        // Generate 2-letter codes
        const codes: string[] = [];
        for (let i = 0; i < 26; i++) {
            for (let j = 0; j < 26; j++) {
                codes.push(String.fromCharCode(97 + i) + String.fromCharCode(97 + j));
                if (codes.length >= limitedWords.length) {
                    break;
                }
            }
            if (codes.length >= limitedWords.length) {
                break;
            }
        }

        // Create code to position mapping
        const codeMap = new Map<string, vscode.Position>();
        const decorations: vscode.DecorationOptions[] = [];

        for (let i = 0; i < limitedWords.length; i++) {
            const code = codes[i];
            const wordInfo = limitedWords[i];
            codeMap.set(code, wordInfo.position);

            decorations.push({
                range: new vscode.Range(wordInfo.position, wordInfo.position)
            });
        }

        // Create decoration type with absolute positioning
        const decorationType = vscode.window.createTextEditorDecorationType({
            before: {
                contentText: '',
                backgroundColor: '#FFD700',
                color: '#000',
                fontWeight: 'bold',
                border: '1px solid #000',
                textDecoration: 'none; position: absolute; z-index: 1; padding: 0 2px;'
            }
        });

        // Apply decorations with codes
        const decorationsWithCodes = decorations.map((decoration, index) => ({
            range: decoration.range,
            renderOptions: {
                before: {
                    contentText: codes[index]
                }
            }
        }));

        editor.setDecorations(decorationType, decorationsWithCodes);

        // Save the current viewport position
        const savedVisibleRange = editor.visibleRanges[0];

        try {
            // Capture user input
            const input = await vscode.window.showInputBox({
                prompt: 'Type 2-letter code to jump',
                placeHolder: 'aa, ab, ac...',
                validateInput: (value: string) => {
                    if (value.length === 0) {
                        return null;
                    }
                    if (value.length < 2) {
                        return 'Type 2 letters';
                    }
                    if (value.length > 2) {
                        return 'Only 2 letters allowed';
                    }
                    if (!codeMap.has(value.toLowerCase())) {
                        return 'Invalid code';
                    }
                    return null;
                }
            });

            // Handle user input
            if (input && input.length === 2) {
                const targetPosition = codeMap.get(input.toLowerCase());
                if (targetPosition) {
                    const newSelection = new vscode.Selection(targetPosition, targetPosition);
                    editor.selection = newSelection;
                    
                    // Restore the viewport position to prevent scrolling
                    editor.revealRange(savedVisibleRange, vscode.TextEditorRevealType.Default);
                }
            }
        } finally {
            // Cleanup
            decorationType.dispose();
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}

