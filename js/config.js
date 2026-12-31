/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Central Personalization Configuration (js/config.js)
 * ============================================================================
 * Edit any text, names, dates, photos, audio paths, or password below
 * without touching any application logic.
 */

window.APP_CONFIG = {
  /* --------------------------------------------------------------------------
   * 1. RECIPIENT & PROJECT IDENTITY
   * ------------------------------------------------------------------------*/
  recipient: {
    projectTitle: "00:00 — A New Year With You 💜",
    name: "Neha",
    nicknames: ["My Love", "Babuu", "My Purple", "Jaanu"],
    senderSignature: "Forever yours 💜",
    year: 2027
  },

  /* --------------------------------------------------------------------------
   * 2. MIDNIGHT COUNTDOWN (Asia/Kolkata — IST, UTC+05:30)
   * ------------------------------------------------------------------------*/
  countdown: {
    // ISO 8601 with explicit +05:30 offset guarantees Asia/Kolkata accuracy in every browser
    targetDateIST: "2027-01-01T00:00:00+05:30",
    timezoneLabel: "IST (Asia/Kolkata)",
    heading: "Before this year ends, I have something for you...",
    supportingText: "Another year is about to begin. And there's someone I want in every chapter of mine.",
    afterTargetMessage: "2027 has officially begun. And I still choose you.",
    startButtonText: "Let's Begin 💜"
  },

  /* --------------------------------------------------------------------------
   * 3. CORE RELATIONSHIP MESSAGES (Confession, Reassurance, Hug, Closing)
   * ------------------------------------------------------------------------*/
  relationshipMessages: {
    confession: {
      heading: "You Are Mine, And I Am Yours 🫀",
      instruction: "Bring these two hearts together...",
      tapHint: "Drag the hearts together (or tap them to draw closer)",
      meLabel: "Me",
      herLabel: "Neha",
      lines: [
        "Tum meri ho, aur main tumhara hoon.",
        "Main tumhe apna maanta hoon, sirf achhe dinon mein nahi, har din.",
        "Tumhare bina rehna mujhe mushkil lagta hai, kyunki tum meri life ka bahut special hissa ban chuki ho.",
        "Main tumhe kabhi apni feelings guess karne par majboor nahi karna chahta.",
        "Agar kabhi kuch bura lage, kuch galat lage, ya mujhse koi shikayat ho, toh please mujhe clearly batana.",
        "Main sununga, samjhunga aur hum dono milkar theek karenge."
      ],
      finalMessage: "I don't want a perfect relationship, Babuu. I want an honest one, where we never stop choosing each other."
    },

    reassurance: {
      heading: "For the days when things don't feel right...",
      envelopePrompt: "Tap to open this letter whenever your heart feels heavy",
      paragraphs: [
        "Babuu, hum hamesha ek jaise mood mein nahi rahenge. Kabhi main galat hounga, kabhi tum, kabhi circumstances. Lekin main nahi chahta ki hum apni ego ko apne rishte se bada hone dein.",
        "Tumhe kuch bhi bura lage toh mujhe bata dena. Chup rehkar khud ko pareshan mat karna. Main tumhari baat sunna chahta hoon, tumhe samajhna chahta hoon. Aur agar kabhi tumhe thoda space chahiye, woh bhi respect karunga.",
        "Hum ek doosre ke against nahi hain, Babuu. Hum ek team hain."
      ],
      promiseButtonText: "A promise for difficult days 💜",
      promiseToast: "Always on your team, through quiet days and bright days alike. 💜"
    },

    hug: {
      heading: "A Hug From Me 🤗",
      instruction: "Put your finger here for 3 seconds...",
      desktopHint: "Press and hold the glowing heart for 3 seconds",
      holdDurationMs: 3000,
      completedMessage: "Consider this a little hug from me. I wish I could give you one right now.",
      subMessage: "Whenever you miss me, you can come back here and hold this heart.",
      voiceButtonLabel: "Hear my voice too 🎙️"
    },

    closingNote: [
      "Neha, main tumse har roz perfect hone ka promise nahi kar sakta. Lekin itna zaroor keh sakta hoon ki tumhare saath is rishte ko samajhne, sambhalne aur khoobsurat banane ki koshish kabhi nahi chhodunga.",
      "Tum meri favourite person ho, aur main chahta hoon ki tumhe kabhi apni jagah mere dil mein doubt na karni pade.",
      "Main tumhara hoon, Babuu. Aur har naye saal mein, har naye din mein, tumhe dobara choose karna chahta hoon. 💜"
    ]
  },

  /* --------------------------------------------------------------------------
   * 4. OUR LITTLE UNIVERSE: MOVING NAMES TO A HEART
   * ------------------------------------------------------------------------*/
  constellationNames: {
    names: [
      "NEHA",
      "MY LOVE",
      "BABUU",
      "MY PURPLE",
      "JAANU",
      "MY FAVOURITE PERSON"
    ],
    centralText: "NEHA 💜",
    supportingText: "Even in a universe full of stars, my eyes would search for you.",
    finalTransitionText: "Itni saari duniya mein, meri favourite jagah tumhare paas hai."
  },

  /* --------------------------------------------------------------------------
   * 5. THE FLOWER THAT BLOOMS FOR YOU 🌷
   * ------------------------------------------------------------------------*/
  flower: {
    openingMessage: "I have something for you. But this time, you have to make it bloom.",
    seedPrompt: "Touch the glowing seed ✨",
    finalMessage: "Main tumhe sirf phool nahi dena chahta, main tumhari zindagi mein har din kuch aisa karna chahta hoon jisse tum khilti raho.",
    tagline: "One flower for my favourite person. 🌷💜",
    acceptButtonText: "Accept my flower 🌷",
    acceptedSignature: "With all my heart, always yours — for my Neha 💜"
  },

  /* --------------------------------------------------------------------------
   * 6. THE THINGS I WANT YOU TO KNOW (Floating Letter Wall)
   * ------------------------------------------------------------------------*/
  letters: {
    heading: "The Things I Want You To Know",
    subheading: "Tap any glowing card to unfold what's written inside.",
    cards: [
      {
        id: "letter-1",
        prompt: "Tum meri life mein aayi toh...",
        answer: "Sab kuch pehle se zyada meaningful lagne laga. Ordinary days bhi ab ek warm feeling ke saath khatam hote hain, sirf isliye kyunki tum meri zindagi mein ho."
      },
      {
        id: "letter-2",
        prompt: "Tumhari ek baat jo mujhe sabse achhi lagti hai...",
        answer: "Tumhara apna genuine hona — jis tarah tum chhoti-chhoti baaton par khush hoti ho aur jis tarah tum dil se care karti ho. Please kabhi apni yeh simplicity mat khona."
      },
      {
        id: "letter-3",
        prompt: "Main tumse ek baat kabhi nahi chhupana chahta...",
        answer: "Ki tum mere liye kitni zaroori ho. Main nahi chahta ki tumhe kabhi bhi mere dil mein apni jagah ke baare mein zara sa bhi doubt ho."
      },
      {
        id: "letter-4",
        prompt: "Jab tum mujhse naraz hoti ho...",
        answer: "Mera intention kabhi tumhe hurt karne ka nahi hota, Babuu. Mujhe bas yahi lagta hai ki hum aaram se baat karein, ek doosre ko samjhein aur sab theek kar lein."
      },
      {
        id: "letter-5",
        prompt: "Main chahta hoon ki tum hamesha...",
        answer: "Khud ko safe, valued, respected aur loved feel karo — apni freedom, apne dreams aur apni smile ke saath."
      },
      {
        id: "letter-6",
        prompt: "Ek baat jo main roz tumhe kehna chahta hoon...",
        answer: "Thank you for being you, Jaanu. Tum meri favourite person ho, aaj bhi aur aane wale har saal mein bhi. 💜"
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * 7. OUR LITTLE RELATIONSHIP MUSEUM (Scrapbook)
   * Add your real photos in /images/ and update the `image` path & `caption`.
   * Leave `image: ""` or keep the path until you add the file — missing files
   * automatically render an elegant cosmic Polaroid placeholder.
   * ------------------------------------------------------------------------*/
  museum: {
    heading: "Our Little Relationship Museum",
    subheading: "A quiet gallery built for our memories — ready for the photographs we love and the ones we're still going to take.",
    sections: [
      {
        id: "beginning",
        title: "The Beginning",
        note: "Where our story gently started.",
        photos: [
          {
            image: "images/personal-photo-1.jpg",
            caption: "A moment from where it all began 💜",
            dateLabel: "Chapter 01",
            placeholderHint: "Add images/personal-photo-1.jpg to display your photo here"
          }
        ]
      },
      {
        id: "little-things",
        title: "Little Things About Us",
        note: "The quiet, ordinary moments that mean the most.",
        photos: [
          {
            image: "images/personal-photo-2.jpg",
            caption: "The little details I never want to forget ✨",
            dateLabel: "Chapter 02",
            placeholderHint: "Add images/personal-photo-2.jpg to display your photo here"
          }
        ]
      },
      {
        id: "favourite-person",
        title: "My Favourite Person",
        note: "A frame dedicated entirely to you, Neha.",
        photos: [
          {
            image: "images/personal-photo-3.jpg",
            caption: "My favourite smile in the whole universe 🌸",
            dateLabel: "My Purple",
            placeholderHint: "Add images/personal-photo-3.jpg to display your photo here"
          }
        ]
      },
      {
        id: "remember",
        title: "Moments I Want To Remember",
        note: "Snapshots worth keeping close forever.",
        photos: [
          {
            image: "images/personal-photo-4.jpg",
            caption: "Keeping this close to my heart 🫶",
            dateLabel: "Timeless",
            placeholderHint: "Add images/personal-photo-4.jpg to display your photo here"
          }
        ]
      },
      {
        id: "next-chapter",
        title: "Our Next Chapter",
        note: "Waiting to be filled with 2027 memories.",
        photos: [
          {
            image: "images/personal-photo-5.jpg",
            caption: "Reserved for our favourite 2027 memory 🎆",
            dateLabel: "2027",
            placeholderHint: "Add images/personal-photo-5.jpg when we capture our next memory"
          }
        ]
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * 8. QUIZZES (Quiz 1: Love Quiz & Quiz 2: How Much Do You Know My Heart?)
   * ------------------------------------------------------------------------*/
  quiz: {
    loveQuiz: {
      heading: "Let's see how well you know us! 🥹",
      subheading: "No wrong answers here — just honest, cute ones.",
      questions: [
        {
          question: "Who is the most pagal person in this relationship?",
          options: [
            { label: "Me", reaction: "Haha, self-awareness level 100! And honestly, your pagalpan is my favourite thing. 😂💜" },
            { label: "You", reaction: "Guilty as charged! Especially when it comes to over-adoring you. 😌💜" },
            { label: "Both of us", reaction: "Certified iconic duo. Two pagals, one very happy heart. 🥹✨" }
          ]
        },
        {
          question: "Who steals whose attention?",
          options: [
            { label: "You steal mine", reaction: "Aww, I'll gladly keep stealing it — and protecting it too. 💗" },
            { label: "I steal yours", reaction: "Effortlessly, every single time! One message from you and I'm smiling. 🫠💜" },
            { label: "We steal each other's", reaction: "Fair trade — my attention is permanently booked under your name anyway. 🫶" }
          ]
        },
        {
          question: "Who gets jealous first?",
          options: [
            { label: "Me", reaction: "Cute! Just remember: nobody else even comes close to your place in my heart. 💜" },
            { label: "You", reaction: "Okay maybe a little... only because you're way too precious to me. 🙈💗" },
            { label: "Both", reaction: "A tiny bit of cute possessiveness + a whole lot of trust. Balanced! 🥹✨" }
          ]
        },
        {
          question: "Who is more dramatic?",
          options: [
            { label: "Me", reaction: "And I love every single episode of your drama, Babuu. Never change! 🎭💜" },
            { label: "You", reaction: "Hey! Making a whole galaxy website for you might prove your point a little. 😂🌌" },
            { label: "Equal competition", reaction: "Honestly, we both deserve awards. Best couple in every genre! 🏆💗" }
          ]
        },
        {
          question: "Who is more likely to miss the other person?",
          options: [
            { label: "Me", reaction: "My heart just melted. Whenever you miss me, remember I'm probably thinking of you too. 🥹💜" },
            { label: "You", reaction: "100% true. Even a few quiet hours feel way too long without you. 💗" },
            { label: "Both secretly do", reaction: "The sweetest tie ever — missing each other even when we pretend to be busy. 🫶✨" }
          ]
        }
      ],
      finalReveal: "Congratulations! You've won something you already own... MY HEART. ❤️",
      prizeButtonText: "Claim Your Prize 💗",
      prizeMessage: "No terms, no expiry date, no conditions — just me, choosing you, listening to you, and loving you a little more every day, Neha. 💜"
    },

    heartQuiz: {
      heading: "How Much Do You Know My Heart? 💗",
      subheading: "Pick what you think — then see what's genuinely in my heart.",
      questions: [
        {
          question: "What makes my day better instantly?",
          options: [
            "Seeing your name pop up on my screen",
            "Hearing your voice & your laugh",
            "Knowing you're happy and peaceful",
            "All of the above, honestly"
          ],
          myAnswerIndex: 3,
          myAnswerTitle: "My Real Answer: All of the above, honestly 💜",
          myAnswerNote: "Even on tiring days, just talking to you or seeing you smile shifts my entire mood."
        },
        {
          question: "What is my favourite thing about you?",
          options: [
            "Your warm, genuine heart",
            "Your smile and cute expressions",
            "The way you make ordinary moments special",
            "Everything that makes you uniquely Neha"
          ],
          myAnswerIndex: 3,
          myAnswerTitle: "My Real Answer: Everything that makes you uniquely Neha ✨",
          myAnswerNote: "I don't love just one part of you — I love the whole person you are, including your moods, quirks, and kindness."
        },
        {
          question: "What do I miss most when we're not talking?",
          options: [
            "Our random, endless conversations",
            "Sharing the little things from my day with you",
            "The comfort of just having you around",
            "Every single bit of it"
          ],
          myAnswerIndex: 3,
          myAnswerTitle: "My Real Answer: Every single bit of it 🫶",
          myAnswerNote: "Whenever something good or funny happens, my first instinct is always to tell you."
        },
        {
          question: "What is one thing I never want you to doubt?",
          options: [
            "Your place in my heart",
            "That you can tell me honestly if something hurts you",
            "That I respect your space and feelings",
            "That I'll keep choosing you through every kind of day"
          ],
          myAnswerIndex: 0,
          myAnswerTitle: "My Real Answer: Your place in my heart — and every single one of these 💜",
          myAnswerNote: "You're mine, and I'm yours. Never hesitate to speak your heart with me, Babuu."
        }
      ]
    }
  },

  /* --------------------------------------------------------------------------
   * 9. SCRATCH-TO-REVEAL SURPRISES
   * ------------------------------------------------------------------------*/
  scratchCards: [
    {
      id: "scratch-1",
      title: "A Little Compliment",
      icon: "✨",
      message: "Your smile has a way of making even ordinary days feel special."
    },
    {
      id: "scratch-2",
      title: "A Romantic Shayari",
      icon: "🌙",
      message: "Paake tujhe khush rehne laga hoon,\nKhush rehne ka bahana chhod diya hai.\nKabhi shikayat thi mujhe kismat se,\nAb tujhe paake dobara ibadat karne laga hoon."
    },
    {
      id: "scratch-3",
      title: "A Secret Promise",
      icon: "💜",
      message: "I may not be perfect, but I'll always try to make you feel loved, respected and appreciated."
    }
  ],

  /* --------------------------------------------------------------------------
   * 10. TWELVE PROMISES FOR TWELVE MONTHS
   * ------------------------------------------------------------------------*/
  promises: {
    heading: "12 months. 12 little promises. One special person.",
    subheading: "Tap each monthly envelope to open your promise for 2027.",
    months: [
      { month: "January", short: "JAN", promise: "I'll make more beautiful memories with you." },
      { month: "February", short: "FEB", promise: "More reasons to smile." },
      { month: "March", short: "MAR", promise: "More silly conversations." },
      { month: "April", short: "APR", promise: "More patience, even on difficult days." },
      { month: "May", short: "MAY", promise: "More little surprises." },
      { month: "June", short: "JUN", promise: "More appreciation for the little things you do." },
      { month: "July", short: "JUL", promise: "More laughter and unforgettable moments." },
      { month: "August", short: "AUG", promise: "More understanding." },
      { month: "September", short: "SEP", promise: "More adventures together." },
      { month: "October", short: "OCT", promise: "More reasons to feel special." },
      { month: "November", short: "NOV", promise: "More gratitude for having you in my life." },
      { month: "December", short: "DEC", promise: "One more year of choosing you, and a thousand more reasons to smile." }
    ]
  },

  /* --------------------------------------------------------------------------
   * 11. OUR FUTURE BUCKET LIST (12 Glowing Stars)
   * ------------------------------------------------------------------------*/
  bucketList: {
    heading: "Our Future Bucket List ✨",
    subheading: "Tap each glowing star to reveal a wish for us — or add your own star to our sky.",
    addButtonText: "Add our own wish ✨",
    initialWishes: [
      { id: "wish-1", text: "A long walk together.", icon: "🌙" },
      { id: "wish-2", text: "A beautiful date.", icon: "🕯️" },
      { id: "wish-3", text: "Watching the sunset.", icon: "🌅" },
      { id: "wish-4", text: "A day full of laughter.", icon: "😂" },
      { id: "wish-5", text: "Making new memories.", icon: "📸" },
      { id: "wish-6", text: "Celebrating another New Year together.", icon: "🎆" },
      { id: "wish-7", text: "Late-night conversations about everything and nothing.", icon: "🌌" },
      { id: "wish-8", text: "Trying a new favourite food spot together.", icon: "🍰" },
      { id: "wish-9", text: "A cozy movie night with zero distractions.", icon: "🎬" },
      { id: "wish-10", text: "Taking silly photos we'll laugh at years later.", icon: "🧸" },
      { id: "wish-11", text: "Supporting each other's biggest dreams.", icon: "🌟" },
      { id: "wish-12", text: "Opening our 2027 Time Capsule together.", icon: "💌" }
    ]
  },

  /* --------------------------------------------------------------------------
   * 12. VOICE SURPRISE & OPTIONAL CAPSULE AUDIO
   * ------------------------------------------------------------------------*/
  audio: {
    heading: "There's something I want you to hear...",
    supportingText: "Sometimes words on a screen aren't enough. So here's my voice, just for you.",
    loveMessageFile: "assets/love-message.mp3",
    loveMessageTitle: "A Voice Note For My Purple 💜",
    missingFileMessage: "My voice note hasn't been uploaded yet — add your recording at assets/love-message.mp3 to play it right here. 🎙️",
    capsuleAudioFile: "assets/capsule-message.mp3",
    capsuleAudioTitle: "A Voice From December 2026 💌",
    capsuleMissingMessage: "Optional voice recording slot — add assets/capsule-message.mp3 to include your voice inside the 2027 Time Capsule."
  },

  /* --------------------------------------------------------------------------
   * 13. SECRET PASSWORD LETTER
   * IMPORTANT DEVELOPER NOTE:
   * A password stored in a static client-side website (config.js) is NOT
   * secure authentication — anyone inspecting page source can see it.
   * This is purely a playful, romantic surprise and must NEVER be used to
   * protect confidential, financial, or private sensitive information.
   * ------------------------------------------------------------------------*/
  password: {
    heading: "Some things are meant only for us...",
    hint: "Hint: Your favourite colour & one of my favourite nicknames for you 💜",
    // Case-insensitive match; default is "PURPLE"
    secretWord: "PURPLE",
    wrongPasswordMessage: "Hmm, not quite that one, Babuu! Try your favourite colour 💜",
    revealParagraphs: [
      "You know what? Among all the random things that happened in my life, meeting you is one of my favourites.",
      "Some feelings don't need a perfect definition. They just need someone who makes them worth feeling."
    ],
    signature: "Always yours, Jaanu 💜"
  },

  /* --------------------------------------------------------------------------
   * 14. THE DIGITAL TIME CAPSULE 💌
   * Unlocks at: 31 December 2027, 00:00:00 Asia/Kolkata (IST)
   * Developer Preview Mode: Append ?previewCapsule=true to the URL.
   * Preview NEVER alters unlockDateIST or persists an unlocked state.
   * ------------------------------------------------------------------------*/
  timeCapsule: {
    heading: "A Message From The Past...",
    supportingText: "Somewhere in December 2026, someone wanted to leave you a little piece of his heart for the future.",
    unlockDateIST: "2027-12-31T00:00:00+05:30",
    calendarDay: "31",
    calendarMonthYear: "DECEMBER 2027",
    lockedTitle: "Not yet, my purple...",
    lockedMessage: "This little letter is waiting for you. Come back on 31 December 2027.",
    letter: `Hey, my purple... 💜

If you're reading this, we've made it to the last day of 2027.

Do you remember this little website?

Someone created this little universe back in December 2026 because he wanted to give you something that time couldn't easily take away.

I don't know how much has changed since then, how many memories we've made, how many silly conversations we've had, or how many times we've made each other smile.

But I hope one thing hasn't changed.

The way you make my world feel a little more beautiful.

If I could go back to the day I wrote this letter, I would tell that version of myself one thing:

Keep choosing love. Keep appreciating the little things. And never stop being grateful for her.

Happy last day of 2027, my favourite person.

And if life gives me another year, I hope there's a little more of you in it.

Forever my purple. 💜`,
    bottomDateLine: "Written with love on 31 December 2026.",
    customSignature: "— Yours, across every year 💜",
    personalPhoto: "images/capsule-photo.jpg",
    personalPhotoCaption: "A piece of our story preserved for 31 December 2027",
    secondVoiceRecording: "assets/capsule-message.mp3",
    additionalHiddenMessage: "P.S. Thank you for coming back to open this. Now go give me a huge hug! 🫂💜"
  },

  /* --------------------------------------------------------------------------
   * 15. THE LAST DOOR: CHOOSE US AGAIN 💍
   * ------------------------------------------------------------------------*/
  lastDoor: {
    heading: "One last thing before we enter 2027...",
    doorPrompt: "Tap to open the final door ✨",
    question: "Babuu, shall we keep choosing each other, even when the days aren't perfect?",
    options: [
      { id: "always", label: "Always, my love 💜", effect: "hearts", reaction: "Always and in every little way, my purple. 💜" },
      { id: "pagal", label: "Obviously, pagal! 😂", effect: "sparkles", reaction: "Haha, I knew you'd say that — couldn't imagine it any other way! 😂✨" },
      { id: "hug", label: "Come here first, hug me! 🫂", effect: "embrace", reaction: "Sending you the warmest, tightest hug across the universe right now! 🫂💗" }
    ],
    revealMessage: "Then let's make another year of little moments, silly fights, endless conversations, forgiveness, laughter and love.",
    finaleButtonText: "Enter 2027 Together 🎆"
  },

  /* --------------------------------------------------------------------------
   * 16. THE GRAND NEW YEAR FINALE 🎆
   * ------------------------------------------------------------------------*/
  finale: {
    mainHeading: "HAPPY NEW YEAR, MY PURPLE! 💜",
    yearDisplay: "2027",
    line1: "New year. New memories. Same favourite person.",
    line2: "I want you in every chapter. ❤️",
    finalLine: "Forever yours.",
    replayButtonText: "Replay Finale ✨"
  },

  /* --------------------------------------------------------------------------
   * 17. OPTIONAL BACKGROUND MUSIC
   * Never autoplays; controlled strictly by user tap.
   * ------------------------------------------------------------------------*/
  music: {
    file: "assets/background-music.mp3",
    defaultVolume: 0.35,
    missingNotice: "Add your own romantic track at assets/background-music.mp3 to enable background music."
  }
};
