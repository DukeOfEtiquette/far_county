export const RULES_HTML = `
<h1>Far&nbsp;County</h1>
<p><em>Designed and written by Stephen Parkin</em><br>
Version&nbsp;2025-06-19</p>

<h2>Core Rules</h2>
<p>A d100 (roll-under) skill-based system for classic exploration-style play. The Referee presents a dangerous, reactive world while players drive the narrative through free exploration and problem-solving.</p>

<h2>Classes, Templates&nbsp;&amp; Advances</h2>
<p>Each character belongs to any <strong>Class</strong> the campaign has unlocked. A Class grants skill bonuses and a menu of <em>Advances</em>; choose one new Advance after every session.</p>
<ul>
  <li><strong>Adventurer</strong> — Class Skill Bonus: +10 % Luck.<br>
      <em>Cheat Death</em>: next time you would die, flip a coin; on success you survive but cross off this Advance, otherwise you perish.</li>
</ul>

<h2>Creating a New Character</h2>
<ol>
  <li><strong>Starting Skills &percnt;</strong>: two at 60 %, two at 50 %, two at 40 %, all others 20 %; then add <code>&plus;1d10 %</code> to every skill.</li>
  <li><strong>Class</strong>: apply bonuses, pick one Advance.</li>
  <li><strong>Combat Scores</strong>: HP = 8 + Grit Bonus; Dodge = Agility Bonus; Guard = Brawling Bonus; note weapon Bonus Hits.</li>
  <li><strong>Lore</strong>: choose one Lore.</li>
  <li><strong>Starting Gear</strong>: clothing, backpack kit, one weapon, two Quantum Supplies, $10.</li>
</ol>

<h2>Tests</h2>
<p>Roll d100; succeed if ≤ Skill. 95-99 always fail. Critical success = matching double digits on a success; critical failure = doubles on a failure.</p>

<h2>Skills</h2>
<p>Skills fall into <em>Saves</em>, <em>Combat</em>, and <em>Adventuring</em>. Six Saves are Grit, Might, Agility, Discipline, Vigilance and Luck.</p>

<h3>Skill Bonuses</h3>
<ul>
  <li><strong>Grit</strong>: +Bonus HP</li>
  <li><strong>Might</strong>: Melee point-blank hits +Bonus</li>
  <li><strong>Agility</strong>: Dodge up to Bonus hits</li>
  <li><strong>Discipline</strong>: +Bonus max Spell Power</li>
  <li><strong>Brawling</strong>: Guard = Brawling Bonus</li>
  <li><strong>Medicine</strong>: Heal up to Bonus Wounds (1/day)</li>
  <li><strong>Tinkering</strong>: +Bonus progress ticks per success</li>
</ul>

<h3>Improving Skills</h3>
<p>Mark each skill on both a success <em>and</em> failure under pressure. At session end, if both marks are present, erase them and roll over the skill to improve +1d5 % (to a 90 % cap).</p>

<h2>Combat</h2>
<p>Each round (~15 s): reasonable move + one substantial action. Shooting declared first, melee next, spells resolve last.</p>
<p>Attack = test <em>Brawling</em> or <em>Shooting</em>. On a hit, damage = 1s die (1-10) + weapon Bonus Hits; melee damage reduced by Guard, ranged by Dodge.</p>

<h3>Bonus Hits by Weapon &amp; Range</h3>
<table>
  <thead><tr><th>Weapon</th><th>Point Blank</th><th>Close</th><th>Distant</th></tr></thead>
  <tbody>
    <tr><td>Hand Weapon</td><td>&plus;Might Bonus</td><td>&plus;0</td><td>&mdash;</td></tr>
    <tr><td>Improvised</td><td>&plus;0</td><td>&minus;2</td><td>&mdash;</td></tr>
    <tr><td>Pistol</td><td>&plus;2</td><td>&plus;1</td><td>&plus;0</td></tr>
    <tr><td>Rifle</td><td>&mdash;</td><td>&plus;3</td><td>&plus;2</td></tr>
    <tr><td>Shotgun</td><td>&plus;4</td><td>&plus;0 (blast)</td><td>&minus;4 (blast)</td></tr>
  </tbody>
</table>

<h3>Hit Protection, Wounds&nbsp;&amp; Recovery</h3>
<p>HP tops out at 30. Drop to 0 → Grit save vs. incapacitation; fail first aid → coin flip or death. After a fight: 2 Wounds (5 if incapacitated). HP resets after rest, but HP ≤ max HP − Wounds. If Wounds &gt; max HP you die; all Wounds clear after several days’ rest.</p>

<h2 id="spellcasting">Spellcasting</h2>
<p>Cast any readied spell you know; it depletes for the cycle (sun-up / sun-down). Casting takes a full combat round and requires you to remain still. Unless noted, spell effects last [1] hour, range 100 paces, and only one effect per spell name can exist at once.</p>
<ul>
  <li>Any number of unique spell effects may coexist, but you can direct only one at a time.</li>
  <li>Spend Spell Power to amplify bracketed numbers × points spent; max per cycle = Discipline Bonus. Spending &gt;1 point inflicts 1 Wound each after the first.</li>
  <li>Targets may Save to mitigate (not negate) effects; Critical Saves negate entirely.</li>
  <li>Damaged while casting → Discipline test or spell fizzles, you take 1 Wound; incapacitation = Spell Catastrophe.</li>
  <li>You can know at most 10 spells; you may permanently forget a spell to free a slot.</li>
</ul>

<h2>Lore</h2>
<p>With a relevant Lore you may ask the Referee deep questions for detailed answers; otherwise you receive only common knowledge.</p>

<h2>Inventory &amp; Encumbrance</h2>
<p>10 item Slots; extra Slots give –20 % cumulative penalty. Consumables deplete on a failed Luck test. <em>Quantum Supplies</em>: expend a slot, name an item, Luck test → gain it on success.</p>

<h2>Exploration Procedures</h2>

<h3>Wilderness Exploration</h3>
<ul>
  <li>20 % morning/evening for Random Encounter.</li>
  <li>Lack of comfortable rest → Exhausted condition (uses 1 Slot, –10 %).</li>
  <li>Half-day can be spent on Wilderness Actions (scout, forage, craft, etc.).</li>
</ul>
<h4>Spot Rules</h4>
<ul>
  <li><strong>Navigating</strong>: Bushcraft (+10 % with landmark / sketch map, +30 % good map)</li>
  <li><strong>Scouting</strong>: 50 % find hidden feature</li>
  <li><strong>Tracking</strong>: Bushcraft (+30 % dog, +10 % hawk)</li>
  <li><strong>Foraging Herbs</strong>: Bushcraft (–30 % rare)</li>
</ul>

<h3>Dungeon Exploration</h3>
<p>One Encounter check per 10-minute Turn. Resting requires a Turn without an Encounter first.</p>

<h2>The Monster Menu</h2>
<table>
  <thead><tr><th>d&nbsp;Roll</th><th>Cut (Benefit)</th></tr></thead>
  <tbody>
    <tr><td>1-3</td><td>Scraps — no benefit</td></tr>
    <tr><td>4-5</td><td>Meat — heal 2 Wounds</td></tr>
    <tr><td>6-7</td><td>Viscera — remove an affliction</td></tr>
    <tr><td>8-9</td><td>Bones — +1 max HP (to 30)</td></tr>
    <tr><td>10-12</td><td>Rare Organ — roll d6 on Rare Organs</td></tr>
    <tr><td>13-14</td><td>Brain — learn a random/thematic spell</td></tr>
    <tr><td>15-16</td><td>Heart — gain three Advances</td></tr>
  </tbody>
</table>

<h3>Rare Organs (d6)</h3>
<table>
  <thead><tr><th>d6</th><th>Organ (Benefit)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Eyes — gain special sense</td></tr>
    <tr><td>2</td><td>Spinal Cord — gain thematic Lore</td></tr>
    <tr><td>3</td><td>Tongue — speak monster language</td></tr>
    <tr><td>4</td><td>Glands — random beneficial mutation</td></tr>
    <tr><td>5</td><td>Teeth/Claws/Horn — weapon +2 Hits</td></tr>
    <tr><td>6</td><td>Hide/Scales — armour +2 Guard</td></tr>
  </tbody>
</table>

<h3>Mutations</h3>
<p><strong>Type of Mutation (d6)</strong>: 75 % Beastfolk, 15 % Body Modification, 10 % Perilous Mutation.</p>

<h2>Safe Haven Procedures</h2>
<p>Downtime in a secure settlement is measured in weeks; each week characters take two Downtime Actions (recruiting, recuperating, carousing, study, crafting, etc.). Complex tasks use <em>Projects</em> measured in progress ticks.</p>

<h3>Spot Downtime Action Rules</h3>
<ul>
  <li><strong>Recuperation</strong> — clear <em>Wounded</em> condition.</li>
  <li><strong>Recruitment</strong> — hire retainers.</li>
  <li><strong>Study</strong> — 8-tick Project for Lore (+1 tick per $100 expert instruction).</li>
  <li><strong>Gambling</strong> — spend $100: earn 2d6 × $15; 5 % risk major debt.</li>
  <li><strong>Contacts</strong> — 5 % per $10 to contact a figure (max 95 %).</li>
  <li><strong>Crafting</strong> — Tinkering test; cost ¼ Purchase Price.</li>
  <li><strong>Investment</strong> — see Estates &amp; Strongholds.</li>
</ul>

<h2>Estates &amp; Strongholds</h2>
<p>Invest money for passive income (≈1 % per session) or discounted goods (50 %). Strongholds provide narrative benefits, require 10 % seasonal upkeep, and can supply resources, hirelings, or special facilities.</p>
`;
