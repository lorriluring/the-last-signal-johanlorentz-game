export const scenes = {
  start: {
    signalStrength: 1,

    text: "You wake up in an abandoned apartment. Outside the window, neon lights flicker through the rain. A weak radio signal crackles from an old receiver.",

    choices: [
      {
        text: "Follow the signal",
        nextScene: "street",
      },

      {
        text: "Ignore it and stay inside",
        nextScene: "shelter",
      },
    ],
  },

  street: {
    signalStrength: 2,

    text: "You leave the building and step into the empty city streets. The signal grows stronger.",

    choices: [
      {
        text: "Follow the signal along the highway",
        nextScene: "highway",
      },

      {
        text: "Search the abandoned metro station",
        nextScene: "metro",
      },
    ],
  },

  shelter: {
    signalStrength: 1,

    text: "You stay hidden for hours. The signal continues to pulse through the receiver.",

    choices: [
      {
        text: "Investigate the signal after all",
        nextScene: "street",
      },

      {
        text: "Stay hidden",
        nextScene: "badEnding",
      },
    ],
  },

  highway: {
    signalStrength: 3,

    text: "The highway cuts through the ruins of the city. Ahead, a towering broadcast structure glows in the darkness.",

    choices: [
      {
        text: "Approach the tower",
        nextScene: "signalTower",
      },

      {
        text: "Take cover and observe",
        nextScene: "ambush",
      },
    ],
  },

  metro: {
    signalStrength: 4,

    text: "Deep beneath the city, the metro tunnels are silent. The signal becomes almost deafening. A service corridor splits into two paths.",

    choices: [
      {
        text: "Search the abandoned office",
        nextScene: "office",
      },

      {
        text: "Follow the signal deeper underground",
        nextScene: "facility",
      },

      {
        text: "Turn back",
        nextScene: "street",
      },
    ],
  },

  office: {
    signalStrength: 4,

    item: "Access Card",

    flag: "Found Journal",

    text: "Inside the abandoned office you discover an employee journal and an old access card. The journal mentions a hidden AI project beneath the city.",

    choices: [
      {
        text: "Continue towards the signal",
        nextScene: "facility",
      },

      {
        text: "Return to the metro tunnels",
        nextScene: "metro",
      },
    ],
  },

  signalTower: {
    signalStrength: 5,

    text: "You reach the source of the transmission. The tower has been broadcasting continuously for decades.",

    choices: [
      {
        text: "Activate the final broadcast",
        nextScene: "goodEnding",
      },

      {
        text: "Shut the system down",
        nextScene: "badEnding",
      },
    ],
  },

  ambush: {
    signalStrength: 2,

    text: "Shadowy figures emerge from the ruins. You waited too long and lose your chance to reach the signal.",

    choices: [
      {
        text: "Accept your fate",
        nextScene: "badEnding",
      },
    ],
  },

  facility: {
    signalStrength: 5,

    text: "Hidden beneath the city lies a forgotten research facility. A heavily secured door blocks the final chamber.",

    choices: [
      {
        text: "Use the Access Card",
        nextScene: "secretEnding",
        requires: "Access Card",
        requiresFlag: "Found Journal",
      },

      {
        text: "Force the door open",
        nextScene: "badEnding",
      },
    ],
  },

  goodEnding: {
    signalStrength: 5,

    text: "GOOD ENDING: You reactivate the city's communication network. For the first time in years, voices answer the signal. Humanity is not as alone as it seemed.",

    choices: [],
  },

  badEnding: {
    signalStrength: 0,

    text: "BAD ENDING: The signal fades into static. The truth behind the transmission is lost forever, buried beneath the ruins of the city.",

    choices: [],
  },

  secretEnding: {
    signalStrength: 5,

    text: "SECRET ENDING: The journal revealed the truth. The signal originates from an autonomous AI that survived the collapse. Instead of shutting it down, you choose to communicate. The first conversation between humanity and artificial intelligence begins.",

    choices: [],
  },
};
