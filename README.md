# NoTime

[![Firefox Add-on](https://img.shields.io/badge/Firefox-Add--on-FF7139?logo=firefoxbrowser&logoColor=white&style=flat)](https://addons.mozilla.org/en-US/firefox/addon/no-time/)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-D94841?logo=kofi&logoColor=white&style=flat)](https://ko-fi.com/H7K020C473)

A Firefox extension that summarizes the current page in one sentence.

## Install

Install from Firefox Add-ons:

[https://addons.mozilla.org/en-US/firefox/addon/no-time/](https://addons.mozilla.org/en-US/firefox/addon/no-time/)

## Demo

[![NoTime video demo](https://img.youtube.com/vi/DG8ihdxJwgU/maxresdefault.jpg)](https://www.youtube.com/watch?v=DG8ihdxJwgU)

## Configure

Open the extension, click **Settings**, then set:

### [OpenAI](https://developers.openai.com/api/reference/responses/overview)

- **API Key**: your OpenAI API key
- **Base URL**: `https://api.openai.com/v1`
- **Model**: `gpt-5-mini`

### [llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)

- Start `llama-server`
- **API Key**: any value, for example `local`
- **Base URL**: `http://localhost:8080/v1`
- **Model**: the model served by llama.cpp

### [Ollama](https://docs.ollama.com/openai)

- Start Ollama locally
- **API Key**: `ollama`
- **Base URL**: `http://localhost:11434/v1`
- **Model**: your local model, for example `llama3.2`

## Use

1. Open a webpage.
2. Click the NoTime extension icon.
3. Click **Summarize This Page**.

Local AI endpoints must support the OpenAI-compatible `/v1/responses` API.
