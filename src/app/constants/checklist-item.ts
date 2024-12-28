export function getChecklistItems(
  {
    days,
    pronoun,
    possessive,
  }: { days: number; pronoun: string; possessive: string } = {
    days: 7,
    pronoun: 'he',
    possessive: 'his',
  }
): Record<string, { title: string; contemplation: string; hint: string }> {
  return {
    deepestLove: {
      title: $localize`${pronoun} express t${pronoun} deepest love to you.`,
      contemplation: $localize`It's nice to hear that somebody loves you. But is it genuine? Isn't it a bit early? Is it too much? Is it too often? Is it too shallow?`,
      hint: $localize`Ask what ${pronoun} likes t${pronoun} most about you. Dig deeper, no fluff, expect nothing less than genuine attributes of yourself ${pronoun} might've noticed`,
    },
    deepestLoveRequest: {
      title: $localize`${pronoun} demands affirmations of your love.`,
      contemplation: $localize`For how long are you in touch? ${days} days? And ${pronoun} already demands you to express your love?`,
      hint: $localize`Push back. Ain't that a bit too early?`,
    },
    superBoast: {
      title: $localize`He's either super rich or super important`,
      contemplation: $localize`What a luck! T${possessive}  person seems to be a jackpot! Is ${pronoun} really into you? Does ${pronoun} behave like someone with a genuine interest, or ${pronoun} just wants to show off?`,
      hint: $localize`Notice at which context ${pronoun} mentions ${possessive}  wealth or importance. Is it relevant? Is it a response to your question, or just a self-promotion?`,
    },
    quickRecover: {
      title: $localize`${pronoun} recovers from any inflicted hurt a bit too early`,
      contemplation: $localize`Yeah, communication is sometimes a real pain and each misunderstanding might hurt. But is it really that easy to recover? Does the drama match the healing period?`,
      hint: $localize`Try to notice an imbalance here. Some people are pure drama and tend to overreact - you can help ${possessive} by admitting your responsibility, yet providing some reality check whether ${possessive} reaction was not a bit over the top.`,
    },
    noPictureUpdates: {
      title: $localize`${pronoun} don't ask for any picture updates`,
      contemplation: $localize``,
      hint: $localize`${pronoun} likes you much but surprisingly, ${pronoun} rarely ask for some new pic.`,
    },
    neverAnActualpicture: {
      title: $localize`${pronoun} never sends an actual picture of himself.`,
      contemplation: $localize`Is that really hard? We live in times when you can make a selfie in a second. And even if you ask, he's using some archive pics.`,
      hint: $localize`Try to ask for a picture with a specific pose or a gesture. Like a wink. Or from a bed while going to sleep.`,
    },
    repeatedAffirmations: {
      title: $localize`${pronoun} repeats expressions of love and care all time long.`,
      contemplation: $localize`It's nice and cute. But again - is it genuine? Has something new happened that triggers new wave of affection?`,
      hint: $localize`Honestly, do you believe it? It's repetitive as an ad for shoes you wanted to buy a month ago, yet all ads in your instagram feed are crazy about shoes.`,
    },
    noGenuineInput: {
      title: $localize`${pronoun} provides no genuine input`,
      contemplation: $localize``,
      hint: $localize`A good conversation partner takes care of your input. But an sincere acquaintance also explains deeper motivation & feelings`,
    },
    securityDrama: {
      title: $localize`${pronoun} is super sensitive about ${possessive}  own security`,
      contemplation: $localize``,
      hint: $localize`Have you mentioned some friends opinion about your dating? Was ${possessive}  reaction adequate?`,
    },
    confirmationLove: {
      title: $localize`${pronoun} express deepest your love every time you've followed ${possessive}  command`,
      contemplation: $localize``,
      hint: $localize`Let him explains why ${pronoun} loves you so much. Expect something nice and creative, nothing less`,
    },
    languageChange: {
      title: $localize`${possessive}  language or grammar changes t${pronoun} time`,
      contemplation: $localize`Working around t${pronoun} clock? Yeah, we all get tired in t${pronoun} evening. But somebody's grammar or language style may chance so drastically, one could say you talk to a different person. Sadly, that might be true.`,
      hint: $localize`Take some care about languages nuances used - once ${pronoun} might be a poet, next time ${pronoun} talks as an illiterate trash.`,
    },
    promisesCheck: {
      title: $localize`${pronoun} makes bold promises, yet ${pronoun} don't follow them`,
      contemplation: $localize`Sure, it happens to everyone of us. We promise something and we forget. Push back, use t${possessive}  as weapon every time he's boasting about ${possessive}  deepest care.`,
      hint: $localize``,
    },
    musicTaste: {
      title: $localize`${possessive} music taste is mainstream.`,
      contemplation: $localize`Did ${pronoun} just mentioned ${possessive} favourite interpret or a band? Somebody well known and popular, huh? No problem with that.`,
      hint: $localize`Ask about a favourite song. What ${pronoun} likes about it? Tempo? Beat? Lyrics? Didn't ${pronoun} mention some genre yet no artist playing such music? Ask.`,
    },
    ignoredQuestions: {
      title: $localize`${pronoun} ignores your repeated demands for answers or clarity`,
      contemplation: $localize`Is t${possessive}  t${pronoun} care you deserve? I bet you're into genuine care and honesty. Do you fell something is not clear, yet every time you ask he's reluctant or just walks around t${pronoun} topic? Ditch him.`,
      hint: $localize`Don't accept ignorance and shallow answers. If ${pronoun} cares, ${pronoun} has to care about your insecurities and build a trust.`,
    },
  };
}
