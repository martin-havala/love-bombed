import { ChecklistItem } from '../models/model';

// Weights are a judgement call, not science: would a sincere person often do this too?
// 10 = triggers the strongest warning on its own, 5 = they may not be who they say,
// 3-4 = pressure, evasion or a story that doesn't hold, 2 = common in scams but also in real life,
// 1 = only means something next to other signs.
export function getChecklistItems(): Omit<ChecklistItem, 'checked' | 'points'>[] {
  return [
    {
      id: 'moneyRequest',
      category: 'interest',
      weight: 10,
      title: $localize`They ask for money, gift cards or crypto.`,
      example: [
        $localize`My card is blocked and my daughter is in hospital. Could you send me a gift card? I'll pay you back on Friday.`,
      ],
      contemplation: $localize`A sick relative, a frozen account, a ticket to finally meet you, an investment you can't miss. The story changes, the ask doesn't.`,
      hint: $localize`Don't send anything, not even a small amount. Tell a friend about the request and listen to how it sounds out loud.`,
    },
    {
      id: 'avoidsVideoCalls',
      category: 'authenticity',
      weight: 5,
      title: $localize`They always cancel or avoid video calls.`,
      example: [
        $localize`I'm 40 years old... I can call only at certain times, because my cousins sleep in my room to cheer me up.`,
      ],
      contemplation: $localize`A broken camera, a bad connection, a secret job. Once is bad luck. Every time is a pattern.`,
      hint: $localize`Suggest a short, casual call. Being nervous is normal. Notice whether the call ever happens.`,
    },
    {
      id: 'neverAnActualPicture',
      category: 'authenticity',
      weight: 5,
      title: $localize`They never send an actual picture of themselves.`,
      example: [
        $localize`I look terrible today. Here's one from last summer.`,
      ],
      contemplation: $localize`Being camera-shy is fine. But do you only ever get archive pics, even when you ask for a new one?`,
      hint: $localize`Ask for a simple picture from today, like a wave or a thumbs up. A video call tells you more, because pictures can be faked.`,
    },
    {
      id: 'secretIdentity',
      category: 'authenticity',
      weight: 5,
      title: $localize`They are secretly someone famous or important.`,
      example: [
        $localize`I have to tell you who I really am. But nobody can ever know!`,
        $localize`Okay, who are you?`,
        $localize`I'm a royal prince from Dubai, looking for a loyal and deep love.`,
      ],
      contemplation: $localize`Well-known people do guard their privacy. But would they trust someone they've never met with such a big secret, and make such a fuss about it?`,
      hint: $localize`A secret like this also keeps you from checking it. Talk to a friend anyway, and search for the name together with the word "scam".`,
    },
    {
      id: 'confirmationLove',
      category: 'respect',
      weight: 4,
      title: $localize`They are warm when you agree and cold when you don't.`,
      example: [
        $localize`Fine. I thought you were different.`,
      ],
      contemplation: $localize`Everybody gets upset sometimes. But does the affection come back only once you do what they want?`,
      hint: $localize`Say no to something small. Someone who cares may be disappointed, but would usually stay kind.`,
    },
    {
      id: 'securityDrama',
      category: 'respect',
      weight: 4,
      title: $localize`They get upset when you talk to friends about them.`,
      example: [
        $localize`Why did you tell her? This was supposed to be just ours.`,
      ],
      contemplation: $localize`Wanting some privacy is fine. Wanting you to keep the whole relationship secret is not.`,
      hint: $localize`Mention what a friend thinks about the two of you. Are they curious, or do they turn you against that friend?`,
    },
    {
      id: 'storyChanges',
      category: 'honesty',
      weight: 4,
      title: $localize`Their story keeps changing.`,
      example: [
        $localize`My sister? No, I told you, I'm an only child.`,
      ],
      contemplation: $localize`Everybody mixes up a detail now and then. But do their job, age, family or home town stay the same from week to week?`,
      hint: $localize`Write down what they tell you and come back to it later. True stories are easy to repeat.`,
    },
    {
      id: 'deepestLove',
      category: 'interest',
      weight: 3,
      title: $localize`They declare deep love before you've even met.`,
      example: [
        $localize`We've only talked for three days, but I already know you're the one.`,
      ],
      contemplation: $localize`It's nice to hear that somebody loves you, and some people do fall fast. But how well can they know you yet?`,
      hint: $localize`Ask what they like the most about you. Someone who means it can usually name something only you would recognise.`,
    },
    {
      id: 'deepestLoveRequest',
      category: 'respect',
      weight: 3,
      title: $localize`They push you to say "I love you" back.`,
      example: [
        $localize`I said I love you. Why don't you say it back?`,
      ],
      contemplation: $localize`Hoping to hear it is human. Sulking, guilt or asking again and again is pressure.`,
      hint: $localize`Tell them you need more time. Someone with a genuine interest would wait until you're ready.`,
    },
    {
      id: 'languageChange',
      category: 'authenticity',
      weight: 3,
      title: $localize`Their language or grammar changes with the time of day.`,
      example: [
        $localize`Your words are moonlight on a quiet sea. (two hours later) hello dear how is you`,
      ],
      contemplation: $localize`We all get tired in the evening, and some people use a translator. But does it sometimes feel like you talk to a different person? Sadly, that might be true.`,
      hint: $localize`Pay attention to the nuances - once they might be a poet, next time they can barely put a sentence together. Note the time of day.`,
    },
    {
      id: 'ignoredQuestions',
      category: 'honesty',
      weight: 3,
      title: $localize`They dodge simple questions about themselves.`,
      example: [
        $localize`Why so many questions? Tell me about your day instead, beautiful.`,
      ],
      contemplation: $localize`Nobody owes you every detail right away. But is there an answer, or does the topic change each time you ask?`,
      hint: $localize`Ask one simple question again, calmly. "I'd rather not say yet" is an honest answer. Changing the topic every time isn't.`,
    },
    {
      id: 'promisesCheck',
      category: 'honesty',
      weight: 3,
      title: $localize`Your plans to meet always fall through.`,
      example: [
        $localize`I was already at the airport when my boss called. Next month for sure!`,
      ],
      contemplation: $localize`Life happens and plans change. But is there a new emergency every time, right before you were supposed to meet?`,
      hint: $localize`Suggest a day and a public place. Notice whether they offer another date when they cancel.`,
    },
    {
      id: 'switchApp',
      category: 'respect',
      weight: 2,
      title: $localize`They rush you to another app within the first days.`,
      example: [
        $localize`I'm rarely on here. Do you have Session? It's more discreet.`,
      ],
      contemplation: $localize`Moving to a messenger after a while is normal. But dating sites ban reported scammers, and private messengers don't watch. Why the rush?`,
      hint: $localize`Say you'd like to stay where you are for now. Someone with a genuine interest would probably be fine with that.`,
    },
    {
      id: 'superBoast',
      category: 'honesty',
      weight: 2,
      title: $localize`They keep mentioning wealth or status you can't verify.`,
      example: [
        $localize`I've joined a race in Dubai.`,
        $localize`What kind of race?`,
        $localize`Car race.`,
      ],
      contemplation: $localize`Some people are rich or important, and some just like to show off. But does it come up when nobody asked?`,
      hint: $localize`Ask about an ordinary day at their work. Real jobs come with boring details, and real events usually leave some trace online.`,
    },
    {
      id: 'famousFriends',
      category: 'honesty',
      weight: 2,
      title: $localize`They somehow know a lot of famous people.`,
      example: [
        $localize`I had dinner with a famous footballer last night. He's a good friend of mine.`,
        $localize`Wow, do you have a picture?`,
        $localize`He doesn't like pictures.`,
      ],
      contemplation: $localize`Some people do have interesting friends. But how many celebrities can one person know, and is there ever a picture or a story to go with the name?`,
      hint: $localize`Ask how they met. A real friendship usually comes with an ordinary story, not just a famous name.`,
    },
    {
      id: 'genericMessages',
      category: 'interest',
      weight: 2,
      title: $localize`Their messages could be sent to anyone.`,
      example: [
        $localize`What do I like the most about you? Your personality.`,
      ],
      contemplation: $localize`Frequent sweet messages are lovely, and not everybody is a writer. But do they ever pick up something you told them?`,
      hint: $localize`Mention something that happened to you and see whether they remember it a few days later.`,
    },
    {
      id: 'genericTaste',
      category: 'authenticity',
      weight: 1,
      title: $localize`Their tastes look picked to be believable.`,
      example: [
        $localize`I love travelling, good food and music. All kinds, really.`,
      ],
      contemplation: $localize`Liking popular things is fine. But is everything they share just whatever is trending, as if they had to come up with something probable?`,
      hint: $localize`Ask about a favourite song and what they like about it. A real taste comes with a story, an odd choice or a strong opinion.`,
    },
  ];
}
