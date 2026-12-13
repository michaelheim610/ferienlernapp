<script lang="ts">
  import { createEventDispatcher } from 'svelte'
  import type { ChoiceExercise } from '../../lib/types'
  import { splitTemplate } from '../../lib/check'
  import { playCorrect, playTry } from '../../lib/sound'

  export let exercise: ChoiceExercise
  const dispatch = createEventDispatcher<{ solved: void; correct: void }>()

  let chosen: Record<string, string> = {}
  let correct: Record<string, boolean> = {}
  let wrongPick: Record<string, string> = {}
  let missed: Record<string, boolean> = {} // einmal falsch getippt -> Hinweis bleibt stehen

  // Antwort-Optionen je Frage einmalig mischen (frische Reihenfolge pro Aufgabe).
  function shuffle<T>(arr: T[]): T[] {
    const a = [...arr]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }
  const options: Record<string, string[]> = Object.fromEntries(
    exercise.questions.map((q) => [q.id, shuffle(q.options)])
  )

  function choose(qid: string, opt: string) {
    const q = exercise.questions.find((x) => x.id === qid)
    if (!q || correct[qid]) return
    chosen[qid] = opt
    chosen = chosen
    if (opt === q.answer) {
      correct[qid] = true
      correct = correct
      dispatch('correct')
      playCorrect()
      if (exercise.questions.every((x) => correct[x.id])) dispatch('solved')
    } else {
      wrongPick[qid] = opt
      wrongPick = wrongPick
      missed[qid] = true
      missed = missed
      playTry()
      setTimeout(() => {
        wrongPick[qid] = ''
        wrongPick = wrongPick
      }, 500)
    }
  }
</script>

<div class="ch">
  {#each exercise.questions as q (q.id)}
    {@const parts = splitTemplate(q.text)}
    <div class="q" class:done={correct[q.id]}>
      {#if q.swatch}<span class="swatch big" style="background:{q.swatch}"></span>{/if}
      {#if q.pic}<div class="pic">{@html q.pic}</div>{/if}
      <div class="sentence">
        {#each parts as part, i}
          <span>{part}</span>
          {#if i < parts.length - 1}
            <b class="slot">{correct[q.id] ? q.answer : '…'}</b>
          {/if}
        {/each}
      </div>
      <div class="opts">
        {#each options[q.id] as opt}
          <button
            class="opt"
            class:correct={correct[q.id] && chosen[q.id] === opt}
            class:wrong={wrongPick[q.id] === opt}
            disabled={correct[q.id]}
            on:click={() => choose(q.id, opt)}
          >{opt}</button>
        {/each}
      </div>
      {#if q.explain && correct[q.id]}<div class="explain">👍 {q.explain}</div>{/if}
      {#if q.pic && missed[q.id] && !correct[q.id]}<div class="explain soft">Schau nochmal genau aufs Bild!</div>{/if}
    </div>
  {/each}
</div>

<style>
  .ch { display: flex; flex-direction: column; gap: 14px; max-width: 640px; margin-inline: auto; width: 100%; }
  .q {
    background: var(--card);
    border-radius: 18px;
    padding: 14px 16px;
    box-shadow: var(--shadow-sm);
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .q.done { background: #eafff2; }
  .pic { width: 100%; max-width: 260px; align-self: center; }
  .pic :global(svg) { display: block; width: 100%; height: auto; background: #f3efe2; border-radius: 14px; }
  .explain { font-weight: 800; color: var(--green-dark); font-size: 1.05rem; }
  .explain.soft { color: var(--ink-soft); }
  .sentence { font-size: 1.3rem; font-weight: 800; color: var(--ink); }
  .slot { color: var(--violet-dark); }
  .opts { display: flex; gap: 10px; flex-wrap: wrap; }
  .opt {
    min-width: 64px;
    min-height: 56px;
    padding: 0 18px;
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--ink);
    background: var(--card-soft);
    border: 3px solid transparent;
    border-radius: 14px;
    box-shadow: var(--shadow-sm);
  }
  .opt:active { transform: scale(0.96); }
  .opt.correct { background: #d6ffe6; border-color: var(--green-dark); color: var(--green-dark); }
  .opt.wrong { background: #ffe1e1; border-color: var(--red); animation: shake 0.4s; }
</style>
