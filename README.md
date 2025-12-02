# Codealpha Language Translation Tool

A simple and efficient web-based translation application that leverages **LibreTranslate** to provide free and open-source machine translation. This tool uses a local Node.js proxy server to handle API requests to various LibreTranslate mirrors, ensuring reliable access to translation services.

## API Usage

The application uses the **LibreTranslate API** via a proxy server (`server.js`) that attempts to connect to the following public mirrors in order:

1.  `https://libretranslate.de/translate`
2.  `https://translate.astian.org/translate`
3.  `https://translate.fortytwo.workers.dev/translate`

This failover mechanism ensures that if one server is down, the app automatically tries the next one.

## Features

- **Text Translation**: Translate text between multiple supported languages.
- **Language Support**: Supports English, Hindi, French, Spanish, German, and Japanese.
- **Text-to-Speech**: Listen to the pronunciation of the translated text.
- **Copy to Clipboard**: Quickly copy the translation result with a single click.
- **Responsive Design**: Clean and user-friendly interface.

## Supported Languages

The application currently supports the following languages for both source and target:

- **English** (en)
- **Hindi** (hi)
- **French** (fr)
- **Spanish** (es)
- **German** (de)
- **Japanese** (ja)

## Prerequisites

Before running the application, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher recommended)

## Installation & Setup

1.  **Navigate to the project directory:**
    Open your terminal and move to the folder containing the project files.

2.  **Install Dependencies:**
    Run the following command to install the required Node.js packages (`express`, `node-fetch`, `cors`):
    ```bash
    npm install
    ```

## How to Run

1.  **Start the Backend Server:**
    Launch the local proxy server by running:
    ```bash
    node server.js
    ```
    You should see the message: `✅ Local proxy running on http://localhost:3000`

2.  **Open the Application:**
    Open the `index.html` file in your preferred web browser. You can do this by double-clicking the file or dragging it into a browser window.

## Usage & Expected Output

1.  **Select Languages**: Choose your **Source Language** (the language you are typing in) and **Target Language** (the language you want to translate to) from the dropdown menus.
2.  **Enter Text**: Type or paste the text you wish to translate into the input box.
3.  **Translate**: Click the **"Translate"** button.
    -   *Expected Output*: The application will process the request and display the translated text in the result box below.
4.  **Interact**:
    -   Click **"📋 Copy"** to copy the translated text.
    -   Click **"🔊 Speak"** to hear the translated text spoken aloud.
