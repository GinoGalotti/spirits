// What is modelled, what is not, and the reference for the effect language.
import { BASE, data } from './store.js';
import { RULES, TRAITS, ESCALATION_TEXT, LOSS_TEXT } from './compile.js';
import { esc, pct, bar } from './dom.js';

export function drawGuide(el) {
  const notes = [...BASE.cards.filter(c => c.note).map(c => [c.name, c.note]), ...BASE.spirits.flatMap(s => (s.notes || []).map(n => [s.name, n])), ...BASE.aspects.flatMap(a => (a.notes || []).map(n => [`${a.name} aspect`, n]))];
  const solo = BASE.weights.solo || {};
  el.innerHTML = `<h2>Guide</h2><div class="cols" style="margin-top:16px"><section><h3>How far to trust it</h3>
  <p>Use it to compare, not to predict your own win rate. A strong human still beats the AI, most of all with spirits that need long set-ups. It handles France worst: too many towns end most of its games from level 2.</p>
  <p>Read differences between two runs of the same table size. With 200 games, gaps under about 10 points are noise.</p>
  <h3>How the AI decides</h3><p>It gives the island a score: blight, cities, towns, what ravages and builds next, fear, Dahan, and its own presence, cards and energy. <b>Quick</b> takes the growth, cards and targets that raise the score most by the end of the turn. <b>Careful</b> takes the best few growth and card choices, plays each one several turns ahead with shuffled decks, and keeps the one that does best. Careful wins clearly more, but takes seconds a game, or half a minute with two spirits.</p>
  <p>Left alone, the AI follows a script only for the opening turns that won it more games in tests. Choose a script by name to make it follow every turn, or No script to let it play freely.</p>
  <h3>Left out</h3><p>Event cards, so beasts, disease and strife get no event actions. Choices made between spirits, trading and table talk. Second and later repeats of some very unusual powers.</p>
  <h3>Setup by place</h3><p>Boards sit in one standard layout per player count. The drawing keeps each board's true neighbours but not its printed outline. Spirits' starting positions are from memory, so check yours in the workshop.</p></section>
  <section><h3>How well the AI plays each spirit</h3><p class="small">Solo, no adversary. A good player wins nearly all of these.</p>${Object.entries(solo).sort((a, b) => b[1] - a[1]).map(([id, v]) => bar(data().spirits.find(s => s.id === id)?.name ?? id, v, { color: v < 0.4 ? 'var(--mist)' : undefined })).join('')}</section></div>
  <details style="margin-top:22px"><summary>Effect language, for the workshop</summary>
  <p>Write what happens in the target land, separated by <code>;</code>. The workshop shows each effect in plain English as you type.</p>
  <div class="scroll"><table><tbody>${[
    ['fear 2; defend 3', 'Simple amounts'], ['damage 1 per dahan max 4', 'Scaling, with a cap'], ['damage 2 to t/c', 'Only towns and cities'], ['each 1', 'Damage to every invader'], ['destroy 1 t; remove 1 e/t; downgrade 1 t/c; replace 1 c with 2 t', 'e, t, c are explorer, town, city; inv is any of them'],
    ['push 2 e/t; push! 1 dahan; gather 1 beasts', 'With ! it must happen'], ['add 1 wilds; remove 1 blight', 'Tokens: beasts disease wilds badlands vitality strife quake'], ['skip ravage; skip build; isolate', 'Stop invader actions'], ['if dahan>=2 { damage 2 } else { defend 2 }', 'Conditions: pieces, terrain, terror>=2, near beasts, sacred, presence>=2, ravaging, building, 3 sun 2 fire'],
    ['choose { damage 2 | push 3 e/t }', 'The AI picks'], ['random { fear 2 | add 1 blight }', 'One at random; the AI plans on the first'], ['adjacent 1 { fear 1 }', 'Elsewhere: adjacent, each-adjacent, own, each-own, any, every, boards, players, origin'], ['energy 1; gain minor 1; reclaim 1; plays 1; place 2 with !blight', 'Things a spirit gets; add me after energy to pay the user'], ['fast 1; me { fast 1 }', 'A gift that its user shares'], ['pay 2 { again 1 }', 'Pay energy to do more; again repeats the power'],
  ].map(([a, b]) => `<tr><td><code>${esc(a)}</code></td><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>
  <h3 style="margin-top:18px">Tracks and setup</h3><p>Energy and plays are comma lists, such as <code>1,2,2,fire,3+any,reclaim,+1</code>. Setup pieces are <code>2@sands</code> for presence in the highest sands, or <code>t@#3</code> for a town in land 3. Places: jungle, mountain, sands, wetland, #1 to #8, dahan1, dahan2, coast, inland, blight, beasts, empty, no-town, no-building, ocean.</p>
  <h3>Escalations and loss conditions</h3><div class="scroll"><table><tbody>${[...Object.entries(ESCALATION_TEXT), ...Object.entries(LOSS_TEXT)].filter(([k]) => k).map(([k, v]) => `<tr><td><code>${k}</code></td><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div></details>
  <details><summary>Rules an adversary or scenario can change (${Object.keys(RULES).length})</summary><div class="scroll"><table><tbody>${Object.entries(RULES).map(([k, [, d, t]]) => `<tr><td>${esc(t)}</td><td><code>${k}</code></td><td class="n">${d}</td></tr>`).join('')}</tbody></table></div></details>
  <details><summary>Spirit special rules (${Object.keys(TRAITS).length})</summary><div class="scroll"><table><tbody>${Object.entries(TRAITS).map(([k, [, t]]) => `<tr><td><code>${k}</code></td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div></details>
  <details><summary>Cards and spirits that are simplified (${notes.length})</summary><div class="scroll"><table><tbody>${notes.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div></details>
  <p class="small" style="margin-top:22px">A fan-made tool for private play-testing. Spirit Island is by R. Eric Reuss, published by Greater Than Games. Card and board facts come from community projects; wording here is generated, not copied.</p>`;
  void pct;
}
