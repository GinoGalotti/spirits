// Everything the page ships with. The bundler inlines the data and the compiled engine.
import cards from '../data/cards.json';
import spirits from '../data/spirits.json';
import aspects from '../data/aspects.json';
import fear from '../data/fear.json';
import blight from '../data/blight.json';
import boards from '../data/boards.json';
import adversaries from '../data/adversaries.json';
import scenarios from '../data/scenarios.json';
import scripts from '../data/scripts.json';
import weights from '../data/weights.json';
import wasm from '../engine.wasm';
export default { cards, spirits, aspects, fear, blight, boards, adversaries, scenarios, scripts, weights, wasm };
