// Phase presentations in Google Slides, one per phase and language.
// Built by `npm run decks` (scripts/decks/), checked by scripts/decks/qa-decks.py
// (see prompts/presentation-qa.md) and uploaded to the Drive folder
// "Kuma Institute – Phase presentations", shared "anyone with the link: viewer".
// After a rebuild and re-upload, replace the ids here.
export const DECKS = {
  p1: { en: { id: "1lR1YmsHeFSw0lKjKa0Mbm6BZmjiTbMW90XPqkLaTN-c", n: 41 }, fr: { id: "1Lelcn5k7UoTEyiu6c_p0AcXp3ufGHSmcMOQMy8WOvzQ", n: 45 } },
  p2: { en: { id: "10B9aeE1VV3RGoj7M1B9iak6wOSVRP0tsezV4JPlC89U", n: 61 }, fr: { id: "1c94TJMhY76YaKvvCH2203nNw55aakluO6tHci13cUks", n: 64 } },
  p3: { en: { id: "1MZ37uTOgzCzJ78940_A_ni7j06Y8575iOSO63Mv1L4A", n: 61 }, fr: { id: "1UnASDtyzQUKVOUNpWDqdcPQvQl01XtKN6a9tDu08JMI", n: 63 } },
  p4: { en: { id: "1nOM8EeCi6uuuORy-Gq_ebz29ZgHV9zf7-V27WQpe1hY", n: 60 }, fr: { id: "1XA2_HSP09PAhmbtjJBjCkkdgD-Gm_2ch-aCaE9or8ro", n: 63 } },
};

const base = id => `https://docs.google.com/presentation/d/${id}`;

export function deckLinks(id) {
  return {
    embed: `${base(id)}/embed?start=false&loop=false&delayms=5000`,
    open: `${base(id)}/edit?usp=sharing`,
    pptx: `${base(id)}/export/pptx`,
    pdf: `${base(id)}/export/pdf`,
  };
}
