// Foxia : le « cerveau de langage » tourne ici, à côté de la page, pour qu'elle reste fluide pendant qu'il écrit.
// Le modèle (Qwen, libre) est téléchargé une seule fois depuis Hugging Face puis gardé par le navigateur. Aucun serveur, aucun token.
import { WebWorkerMLCEngineHandler } from 'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/+esm';
const handler = new WebWorkerMLCEngineHandler();
self.onmessage = msg => handler.onmessage(msg);
