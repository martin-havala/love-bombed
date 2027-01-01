import { ChecklistItem } from '../models/model';

// Weights are a judgement call, not science: how hard is the sign to explain innocently?
// 10 = triggers the strongest warning on its own, 5 = they may not be who they say, 3-4 = pressure or evasion,
// 2 = common in scams but also in real life, 1 = only means something next to other signs.
export function getChecklistItems(): Omit<ChecklistItem, 'checked' | 'points'>[] {
  return [
    {
      id: 'moneyRequest',
      weight: 10,
      title: $localize`They ask for money, gift cards or crypto.`,
      contemplation: $localize`A sick relative, a frozen account, a ticket to finally meet you, an investment you can't miss. The story changes, the ask doesn't.`,
      hint: $localize`Don't send anything, not even a small amount. Tell a friend about the request and listen to how it sounds out loud.`,
    },
    {
      id: 'avoidsVideoCalls',
      weight: 5,
      title: $localize`They always cancel or avoid video calls.`,
      contemplation: $localize`A broken camera, a bad connection, a secret job. Once is bad luck. Every time is a pattern.`,
      hint: $localize`Suggest a short call right now, not next week. Notice whether you get a call or another excuse.`,
    },
    {
      id: 'switchApp',
      weight: 2,
      title: $localize`They push you to move to another app.`,
      contemplation: $localize`Dating sites ban reported scammers. Private messengers don't watch. Why the rush to leave?`,
      hint: $localize`Say you'd like to stay where you are for now. Someone with a genuine interest will be fine with that.`,
    },
    {
      id: 'deepestLove',
      weight: 2,
      title: $localize`They express the deepest love to you.`,
      contemplation: $localize`It's nice to hear that somebody loves you. But is it genuine? Isn't it a bit early? Is it too much? Is it too often? Is it too shallow?`,
      hint: $localize`Ask what they like the most about you. Dig deeper, no fluff, expect nothing less than genuine attributes of yourself they might've noticed.`,
    },
    {
      id: 'deepestLoveRequest',
      weight: 3,
      title: $localize`They demand affirmations of your love.`,
      contemplation: $localize`How long have you been in touch? And they already demand that you express your love?`,
      hint: $localize`Push back. Ain't that a bit too early?`,
    },
    {
      id: 'superBoast',
      weight: 2,
      title: $localize`They're either super rich or super important.`,
      contemplation: $localize`What luck! This person seems to be a jackpot! Are they really into you? Do they behave like someone with a genuine interest, or do they just want to show off?`,
      hint: $localize`Notice in which context they mention their wealth or importance. Is it relevant? Is it a response to your question, or just self-promotion?`,
    },
    {
      id: 'quickRecover',
      weight: 1,
      title: $localize`They recover from any inflicted hurt a bit too early.`,
      contemplation: $localize`Yeah, communication is sometimes a real pain and each misunderstanding might hurt. But is it really that easy to recover? Does the drama match the healing period?`,
      hint: $localize`Try to notice an imbalance here. Some people are pure drama and tend to overreact - you can help them by admitting your responsibility, yet providing some reality check whether their reaction was not a bit over the top.`,
    },
    {
      id: 'noPictureUpdates',
      weight: 1,
      title: $localize`They don't ask for any picture updates.`,
      hint: $localize`They like you so much but, surprisingly, they rarely ask for a new pic.`,
    },
    {
      id: 'neverAnActualPicture',
      weight: 5,
      title: $localize`They never send an actual picture of themselves.`,
      contemplation: $localize`Is that really hard? We live in times when you can take a selfie in a second. And even if you ask, they're using some archive pics.`,
      hint: $localize`Try to ask for a picture with a specific pose or a gesture. Like a wink. Or from bed while going to sleep.`,
    },
    {
      id: 'repeatedAffirmations',
      weight: 1,
      title: $localize`They repeat expressions of love and care all the time.`,
      contemplation: $localize`It's nice and cute. But again - is it genuine? Has something new happened that triggers a new wave of affection?`,
      hint: $localize`Honestly, do you believe it? It's as repetitive as an ad for shoes you wanted to buy a month ago, yet all ads in your Instagram feed are crazy about shoes.`,
    },
    {
      id: 'noGenuineInput',
      weight: 1,
      title: $localize`They provide no genuine input.`,
      hint: $localize`A good conversation partner takes care of your input. But a sincere acquaintance also explains deeper motivation & feelings.`,
    },
    {
      id: 'securityDrama',
      weight: 3,
      title: $localize`They are super sensitive about their own security.`,
      hint: $localize`Have you mentioned some friend's opinion about your dating? Was their reaction adequate?`,
    },
    {
      id: 'confirmationLove',
      weight: 4,
      title: $localize`They express the deepest love every time you've followed their command.`,
      hint: $localize`Let them explain why they love you so much. Expect something nice and creative, nothing less.`,
    },
    {
      id: 'languageChange',
      weight: 3,
      title: $localize`Their language or grammar changes with the time of day.`,
      contemplation: $localize`Working around the clock? Yeah, we all get tired in the evening. But somebody's grammar or language style may change so drastically, one could say you talk to a different person. Sadly, that might be true.`,
      hint: $localize`Pay attention to the language nuances used - once they might be a poet, next time they can barely put a sentence together.`,
    },
    {
      id: 'promisesCheck',
      weight: 2,
      title: $localize`They make bold promises, yet they don't follow them.`,
      contemplation: $localize`Sure, it happens to every one of us. We promise something and we forget. Push back, bring this up every time they're boasting about their deepest care.`,
    },
    {
      id: 'musicTaste',
      weight: 1,
      title: $localize`Their music taste is mainstream and short on details.`,
      contemplation: $localize`Did they just mention their favourite singer or a band? Somebody well known and popular, huh? No problem with that.`,
      hint: $localize`Ask about a favourite song. What do they like about it? Tempo? Beat? Lyrics? Didn't they mention some genre yet no artist playing such music? Ask.`,
    },
    {
      id: 'ignoredQuestions',
      weight: 3,
      title: $localize`They ignore your repeated demands for answers or clarity.`,
      contemplation: $localize`Is this the care you deserve? I bet you're into genuine care and honesty. Do you feel something is not clear, yet every time you ask they're reluctant or just walk around the topic? Ditch them.`,
      hint: $localize`Don't accept ignorance and shallow answers. If they care, they have to care about your insecurities and build trust.`,
    },
  ];
}
