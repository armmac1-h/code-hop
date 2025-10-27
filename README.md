# Simple Jumpy

A VS Code extension that allows you to quickly jump to any visible word using 2-letter codes.

## Features

- Press `Shift+Enter` to activate jump mode
- See 2-letter codes (aa, ab, ac, etc.) appear next to each visible word
- Type any 2-letter code to instantly jump your cursor to that word
- Works with up to 676 visible words (all 2-letter combinations from aa-zz)

## Installation & Testing

1. Open the `jumpy-extension` folder in VS Code
2. Run `npm install` to install dependencies
3. Run `npm run compile` to compile TypeScript
4. Press `F5` to launch the Extension Development Host
5. In the new window, open any file
6. Press `Shift+Enter` to activate jump mode
7. Type a 2-letter code to jump to that word

## Usage

1. Open any text file
2. Press `Shift+Enter` (or run command "Toggle Jump Mode")
3. You'll see yellow labels with 2-letter codes appear next to words
4. Type any visible code (e.g., "ab", "cd") in the input box
5. Your cursor will jump to that word!

## Keybindings

- `Shift+Enter` - Toggle Jump Mode

## Development

### Compile

```bash
npm run compile
```

### Watch mode

```bash
npm run watch
```

## Requirements

- VS Code 1.85.0 or higher

## Known Limitations

- Maximum 676 words can be labeled at once (26×26 combinations)
- Only matches word boundaries (letters, numbers, underscores)