# The cast

One file per character on the portfolio's train. The file name is the character's id on the site.

    ---
    name: what he is called
    game: which game
    voice: ids or names, best first
    ---
    who he is, in plain words

`voice` is a comma-separated list, tried in order. `name:santa_washed_up_02` looks for a voice with
that name in the ElevenLabs account; anything else is a voice id. So a voice you make later and call
"grumbo" is picked up by itself, with nothing to edit here.

After changing a file: `node sync-cast.mjs`, commit, push. The site picks it up when the Worker deploys.
Check what is live: https://orb-brain.colinwillowtree.workers.dev/persona?as=grumbo
