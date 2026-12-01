// Authored role-play only; no engine calls, network or generated dialogue.
export const conversations=Object.freeze([
  {
    "id": "family",
    "title": "Breakfast with family",
    "speaker": "Parent",
    "hanzi": "家人",
    "goal": "Practice asking for breakfast and thanking someone.",
    "opening": {
      "hanzi": "你想吃什么？",
      "pinyin": "Nǐ xiǎng chī shénme?",
      "english": "What would you like to eat?"
    },
    "branches": [
      {
        "reply": {
          "hanzi": "我想吃面包。",
          "pinyin": "Wǒ xiǎng chī miànbāo.",
          "english": "I would like bread."
        },
        "followup": {
          "hanzi": "好，我给你拿面包。",
          "pinyin": "Hǎo, wǒ gěi nǐ ná miànbāo.",
          "english": "Okay, I'll get you some bread."
        },
        "choices": [
          {
            "reply": {
              "hanzi": "谢谢！",
              "pinyin": "Xièxie!",
              "english": "Thank you!"
            },
            "ending": {
              "hanzi": "不客气。慢慢吃！",
              "pinyin": "Bú kèqi. Mànmàn chī!",
              "english": "You're welcome. Enjoy your breakfast!"
            }
          },
          {
            "reply": {
              "hanzi": "我也想喝牛奶。",
              "pinyin": "Wǒ yě xiǎng hē niúnǎi.",
              "english": "I'd also like some milk."
            },
            "ending": {
              "hanzi": "好的，我给你倒一杯。",
              "pinyin": "Hǎo de, wǒ gěi nǐ dào yì bēi.",
              "english": "Okay, I'll pour you a glass."
            }
          }
        ]
      },
      {
        "reply": {
          "hanzi": "我想吃鸡蛋。",
          "pinyin": "Wǒ xiǎng chī jīdàn.",
          "english": "I would like eggs."
        },
        "followup": {
          "hanzi": "好，我给你煮鸡蛋。",
          "pinyin": "Hǎo, wǒ gěi nǐ zhǔ jīdàn.",
          "english": "Okay, I'll cook you an egg."
        },
        "choices": [
          {
            "reply": {
              "hanzi": "谢谢！",
              "pinyin": "Xièxie!",
              "english": "Thank you!"
            },
            "ending": {
              "hanzi": "不客气。慢慢吃！",
              "pinyin": "Bú kèqi. Mànmàn chī!",
              "english": "You're welcome. Enjoy your breakfast!"
            }
          },
          {
            "reply": {
              "hanzi": "我也想喝牛奶。",
              "pinyin": "Wǒ yě xiǎng hē niúnǎi.",
              "english": "I'd also like some milk."
            },
            "ending": {
              "hanzi": "好的，我给你倒一杯。",
              "pinyin": "Hǎo de, wǒ gěi nǐ dào yì bēi.",
              "english": "Okay, I'll pour you a glass."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "school",
    "title": "Meet a classmate",
    "speaker": "Classmate",
    "hanzi": "同学",
    "goal": "Introduce yourself and make a friend.",
    "opening": {
      "hanzi": "你好！你叫什么名字？",
      "pinyin": "Nǐ hǎo! Nǐ jiào shénme míngzi?",
      "english": "Hello! What's your name?"
    },
    "branches": [
      {
        "reply": {
          "hanzi": "你好，我是新同学。",
          "pinyin": "Nǐ hǎo, wǒ shì xīn tóngxué.",
          "english": "Hello, I'm a new classmate."
        },
        "followup": {
          "hanzi": "欢迎你！你喜欢什么课？",
          "pinyin": "Huānyíng nǐ! Nǐ xǐhuan shénme kè?",
          "english": "Welcome! What class do you like?"
        },
        "choices": [
          {
            "reply": {
              "hanzi": "我喜欢数学。",
              "pinyin": "Wǒ xǐhuan shùxué.",
              "english": "I like math."
            },
            "ending": {
              "hanzi": "太好了，我们可以一起学习。",
              "pinyin": "Tài hǎo le, wǒmen kěyǐ yìqǐ xuéxí.",
              "english": "Great, we can study together."
            }
          },
          {
            "reply": {
              "hanzi": "我喜欢中文课。",
              "pinyin": "Wǒ xǐhuan Zhōngwén kè.",
              "english": "I like Chinese class."
            },
            "ending": {
              "hanzi": "我也喜欢中文！",
              "pinyin": "Wǒ yě xǐhuan Zhōngwén!",
              "english": "I like Chinese too!"
            }
          }
        ]
      },
      {
        "reply": {
          "hanzi": "你好！很高兴认识你。",
          "pinyin": "Nǐ hǎo! Hěn gāoxìng rènshi nǐ.",
          "english": "Hello! Nice to meet you."
        },
        "followup": {
          "hanzi": "我也很高兴认识你。你喜欢什么课？",
          "pinyin": "Wǒ yě hěn gāoxìng rènshi nǐ. Nǐ xǐhuan shénme kè?",
          "english": "Nice to meet you too. What class do you like?"
        },
        "choices": [
          {
            "reply": {
              "hanzi": "我喜欢数学。",
              "pinyin": "Wǒ xǐhuan shùxué.",
              "english": "I like math."
            },
            "ending": {
              "hanzi": "太好了，我们可以一起学习。",
              "pinyin": "Tài hǎo le, wǒmen kěyǐ yìqǐ xuéxí.",
              "english": "Great, we can study together."
            }
          },
          {
            "reply": {
              "hanzi": "我喜欢中文课。",
              "pinyin": "Wǒ xǐhuan Zhōngwén kè.",
              "english": "I like Chinese class."
            },
            "ending": {
              "hanzi": "我也喜欢中文！",
              "pinyin": "Wǒ yě xǐhuan Zhōngwén!",
              "english": "I like Chinese too!"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "restaurant",
    "title": "Order lunch",
    "speaker": "Server",
    "hanzi": "服务员",
    "goal": "Order a meal and choose a drink.",
    "opening": {
      "hanzi": "你好，请问你想吃什么？",
      "pinyin": "Nǐ hǎo, qǐngwèn nǐ xiǎng chī shénme?",
      "english": "Hello, what would you like to eat?"
    },
    "branches": [
      {
        "reply": {
          "hanzi": "我要一碗面。",
          "pinyin": "Wǒ yào yì wǎn miàn.",
          "english": "I'd like a bowl of noodles."
        },
        "followup": {
          "hanzi": "好的，一碗面。你想喝什么？",
          "pinyin": "Hǎo de, yì wǎn miàn. Nǐ xiǎng hē shénme?",
          "english": "Okay, one bowl of noodles. What would you like to drink?"
        },
        "choices": [
          {
            "reply": {
              "hanzi": "请给我一杯水。",
              "pinyin": "Qǐng gěi wǒ yì bēi shuǐ.",
              "english": "Please give me a glass of water."
            },
            "ending": {
              "hanzi": "好的，请稍等。",
              "pinyin": "Hǎo de, qǐng shāo děng.",
              "english": "Okay, please wait a moment."
            }
          },
          {
            "reply": {
              "hanzi": "我想喝茶。",
              "pinyin": "Wǒ xiǎng hē chá.",
              "english": "I'd like tea."
            },
            "ending": {
              "hanzi": "好的，马上来。",
              "pinyin": "Hǎo de, mǎshàng lái.",
              "english": "Okay, coming right up."
            }
          }
        ]
      },
      {
        "reply": {
          "hanzi": "我要一份米饭。",
          "pinyin": "Wǒ yào yí fèn mǐfàn.",
          "english": "I'd like a serving of rice."
        },
        "followup": {
          "hanzi": "好的，一份米饭。你想喝什么？",
          "pinyin": "Hǎo de, yí fèn mǐfàn. Nǐ xiǎng hē shénme?",
          "english": "Okay, one serving of rice. What would you like to drink?"
        },
        "choices": [
          {
            "reply": {
              "hanzi": "请给我一杯水。",
              "pinyin": "Qǐng gěi wǒ yì bēi shuǐ.",
              "english": "Please give me a glass of water."
            },
            "ending": {
              "hanzi": "好的，请稍等。",
              "pinyin": "Hǎo de, qǐng shāo děng.",
              "english": "Okay, please wait a moment."
            }
          },
          {
            "reply": {
              "hanzi": "我想喝茶。",
              "pinyin": "Wǒ xiǎng hē chá.",
              "english": "I'd like tea."
            },
            "ending": {
              "hanzi": "好的，马上来。",
              "pinyin": "Hǎo de, mǎshàng lái.",
              "english": "Okay, coming right up."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "shopping",
    "title": "At the fruit market",
    "speaker": "Vendor",
    "hanzi": "摊主",
    "goal": "Ask prices and decide how much to buy.",
    "opening": {
      "hanzi": "你好，你想买什么？",
      "pinyin": "Nǐ hǎo, nǐ xiǎng mǎi shénme?",
      "english": "Hello, what would you like to buy?"
    },
    "branches": [
      {
        "reply": {
          "hanzi": "苹果多少钱一斤？",
          "pinyin": "Píngguǒ duōshao qián yì jīn?",
          "english": "How much are apples per jin?"
        },
        "followup": {
          "hanzi": "苹果六块钱一斤。你要多少？",
          "pinyin": "Píngguǒ liù kuài qián yì jīn. Nǐ yào duōshao?",
          "english": "Apples are six yuan per jin. How much do you want?"
        },
        "choices": [
          {
            "reply": {
              "hanzi": "我要一斤。",
              "pinyin": "Wǒ yào yì jīn.",
              "english": "I'd like one jin."
            },
            "ending": {
              "hanzi": "好的，我给你称一下。",
              "pinyin": "Hǎo de, wǒ gěi nǐ chēng yíxià.",
              "english": "Okay, I'll weigh that for you."
            }
          },
          {
            "reply": {
              "hanzi": "我先看看，谢谢。",
              "pinyin": "Wǒ xiān kànkan, xièxie.",
              "english": "I'll look around first, thanks."
            },
            "ending": {
              "hanzi": "没问题，慢慢看。",
              "pinyin": "Méi wèntí, mànmàn kàn.",
              "english": "No problem, take your time."
            }
          }
        ]
      },
      {
        "reply": {
          "hanzi": "香蕉多少钱一斤？",
          "pinyin": "Xiāngjiāo duōshao qián yì jīn?",
          "english": "How much are bananas per jin?"
        },
        "followup": {
          "hanzi": "香蕉四块钱一斤。你要多少？",
          "pinyin": "Xiāngjiāo sì kuài qián yì jīn. Nǐ yào duōshao?",
          "english": "Bananas are four yuan per jin. How much do you want?"
        },
        "choices": [
          {
            "reply": {
              "hanzi": "我要一斤。",
              "pinyin": "Wǒ yào yì jīn.",
              "english": "I'd like one jin."
            },
            "ending": {
              "hanzi": "好的，我给你称一下。",
              "pinyin": "Hǎo de, wǒ gěi nǐ chēng yíxià.",
              "english": "Okay, I'll weigh that for you."
            }
          },
          {
            "reply": {
              "hanzi": "我先看看，谢谢。",
              "pinyin": "Wǒ xiān kànkan, xièxie.",
              "english": "I'll look around first, thanks."
            },
            "ending": {
              "hanzi": "没问题，慢慢看。",
              "pinyin": "Méi wèntí, mànmàn kàn.",
              "english": "No problem, take your time."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "career",
    "title": "A job interview",
    "speaker": "Interviewer",
    "hanzi": "面试官",
    "goal": "Talk about your skills and availability.",
    "opening": {
      "hanzi": "你为什么想来这里工作？",
      "pinyin": "Nǐ wèishénme xiǎng lái zhèlǐ gōngzuò?",
      "english": "Why do you want to work here?"
    },
    "branches": [
      {
        "reply": {
          "hanzi": "我想学习新的技能。",
          "pinyin": "Wǒ xiǎng xuéxí xīn de jìnéng.",
          "english": "I want to learn new skills."
        },
        "followup": {
          "hanzi": "很好。你什么时候可以开始工作？",
          "pinyin": "Hěn hǎo. Nǐ shénme shíhou kěyǐ kāishǐ gōngzuò?",
          "english": "Very good. When can you start working?"
        },
        "choices": [
          {
            "reply": {
              "hanzi": "我下周可以开始。",
              "pinyin": "Wǒ xià zhōu kěyǐ kāishǐ.",
              "english": "I can start next week."
            },
            "ending": {
              "hanzi": "好的，谢谢你今天来面试。",
              "pinyin": "Hǎo de, xièxie nǐ jīntiān lái miànshì.",
              "english": "Okay, thanks for coming to the interview today."
            }
          },
          {
            "reply": {
              "hanzi": "我需要两周时间。",
              "pinyin": "Wǒ xūyào liǎng zhōu shíjiān.",
              "english": "I need two weeks."
            },
            "ending": {
              "hanzi": "明白了，我们会再联系你。",
              "pinyin": "Míngbai le, wǒmen huì zài liánxì nǐ.",
              "english": "Understood, we'll contact you again."
            }
          }
        ]
      },
      {
        "reply": {
          "hanzi": "我喜欢和别人一起工作。",
          "pinyin": "Wǒ xǐhuan hé biérén yìqǐ gōngzuò.",
          "english": "I like working with other people."
        },
        "followup": {
          "hanzi": "我们也重视合作。你什么时候可以开始工作？",
          "pinyin": "Wǒmen yě zhòngshì hézuò. Nǐ shénme shíhou kěyǐ kāishǐ gōngzuò?",
          "english": "We value teamwork too. When can you start working?"
        },
        "choices": [
          {
            "reply": {
              "hanzi": "我下周可以开始。",
              "pinyin": "Wǒ xià zhōu kěyǐ kāishǐ.",
              "english": "I can start next week."
            },
            "ending": {
              "hanzi": "好的，谢谢你今天来面试。",
              "pinyin": "Hǎo de, xièxie nǐ jīntiān lái miànshì.",
              "english": "Okay, thanks for coming to the interview today."
            }
          },
          {
            "reply": {
              "hanzi": "我需要两周时间。",
              "pinyin": "Wǒ xūyào liǎng zhōu shíjiān.",
              "english": "I need two weeks."
            },
            "ending": {
              "hanzi": "明白了，我们会再联系你。",
              "pinyin": "Míngbai le, wǒmen huì zài liánxì nǐ.",
              "english": "Understood, we'll contact you again."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "friends",
    "title": "Make weekend plans",
    "speaker": "Friend",
    "hanzi": "朋友",
    "goal": "Invite a friend and choose a time.",
    "opening": {
      "hanzi": "你周末有空吗？",
      "pinyin": "Nǐ zhōumò yǒu kòng ma?",
      "english": "Are you free this weekend?"
    },
    "branches": [
      {
        "reply": {
          "hanzi": "有空，我们去看电影吧！",
          "pinyin": "Yǒu kòng, wǒmen qù kàn diànyǐng ba!",
          "english": "I'm free. Let's see a movie!"
        },
        "followup": {
          "hanzi": "好啊！我们几点见面？",
          "pinyin": "Hǎo a! Wǒmen jǐ diǎn jiànmiàn?",
          "english": "Sure! What time shall we meet?"
        },
        "choices": [
          {
            "reply": {
              "hanzi": "下午两点怎么样？",
              "pinyin": "Xiàwǔ liǎng diǎn zěnmeyàng?",
              "english": "How about two in the afternoon?"
            },
            "ending": {
              "hanzi": "可以，两点见！",
              "pinyin": "Kěyǐ, liǎng diǎn jiàn!",
              "english": "Sure, see you at two!"
            }
          },
          {
            "reply": {
              "hanzi": "下午四点可以吗？",
              "pinyin": "Xiàwǔ sì diǎn kěyǐ ma?",
              "english": "Is four in the afternoon okay?"
            },
            "ending": {
              "hanzi": "没问题，四点见！",
              "pinyin": "Méi wèntí, sì diǎn jiàn!",
              "english": "No problem, see you at four!"
            }
          }
        ]
      },
      {
        "reply": {
          "hanzi": "有空，我们去喝咖啡吧！",
          "pinyin": "Yǒu kòng, wǒmen qù hē kāfēi ba!",
          "english": "I'm free. Let's have coffee!"
        },
        "followup": {
          "hanzi": "好主意！我们几点见面？",
          "pinyin": "Hǎo zhǔyi! Wǒmen jǐ diǎn jiànmiàn?",
          "english": "Good idea! What time shall we meet?"
        },
        "choices": [
          {
            "reply": {
              "hanzi": "下午两点怎么样？",
              "pinyin": "Xiàwǔ liǎng diǎn zěnmeyàng?",
              "english": "How about two in the afternoon?"
            },
            "ending": {
              "hanzi": "可以，两点见！",
              "pinyin": "Kěyǐ, liǎng diǎn jiàn!",
              "english": "Sure, see you at two!"
            }
          },
          {
            "reply": {
              "hanzi": "下午四点可以吗？",
              "pinyin": "Xiàwǔ sì diǎn kěyǐ ma?",
              "english": "Is four in the afternoon okay?"
            },
            "ending": {
              "hanzi": "没问题，四点见！",
              "pinyin": "Méi wèntí, sì diǎn jiàn!",
              "english": "No problem, see you at four!"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "travel",
    "title": "Find your way",
    "speaker": "Local resident",
    "hanzi": "路人",
    "goal": "Ask for directions and clarify how far.",
    "opening": {
      "hanzi": "你好，需要帮忙吗？",
      "pinyin": "Nǐ hǎo, xūyào bāngmáng ma?",
      "english": "Hello, do you need help?"
    },
    "branches": [
      {
        "reply": {
          "hanzi": "请问，地铁站在哪儿？",
          "pinyin": "Qǐngwèn, dìtiězhàn zài nǎr?",
          "english": "Excuse me, where is the subway station?"
        },
        "followup": {
          "hanzi": "一直往前走，然后左转。",
          "pinyin": "Yìzhí wǎng qián zǒu, ránhòu zuǒ zhuǎn.",
          "english": "Go straight ahead, then turn left."
        },
        "choices": [
          {
            "reply": {
              "hanzi": "走路要多久？",
              "pinyin": "Zǒulù yào duō jiǔ?",
              "english": "How long does it take to walk?"
            },
            "ending": {
              "hanzi": "大概十分钟。",
              "pinyin": "Dàgài shí fēnzhōng.",
              "english": "About ten minutes."
            }
          },
          {
            "reply": {
              "hanzi": "明白了，非常感谢！",
              "pinyin": "Míngbai le, fēicháng gǎnxiè!",
              "english": "I understand, thank you very much!"
            },
            "ending": {
              "hanzi": "不客气，路上小心。",
              "pinyin": "Bú kèqi, lùshang xiǎoxīn.",
              "english": "You're welcome. Take care on the way."
            }
          }
        ]
      },
      {
        "reply": {
          "hanzi": "请问，火车站在哪儿？",
          "pinyin": "Qǐngwèn, huǒchēzhàn zài nǎr?",
          "english": "Excuse me, where is the train station?"
        },
        "followup": {
          "hanzi": "一直往前走，然后右转。",
          "pinyin": "Yìzhí wǎng qián zǒu, ránhòu yòu zhuǎn.",
          "english": "Go straight ahead, then turn right."
        },
        "choices": [
          {
            "reply": {
              "hanzi": "走路要多久？",
              "pinyin": "Zǒulù yào duō jiǔ?",
              "english": "How long does it take to walk?"
            },
            "ending": {
              "hanzi": "大概十分钟。",
              "pinyin": "Dàgài shí fēnzhōng.",
              "english": "About ten minutes."
            }
          },
          {
            "reply": {
              "hanzi": "明白了，非常感谢！",
              "pinyin": "Míngbai le, fēicháng gǎnxiè!",
              "english": "I understand, thank you very much!"
            },
            "ending": {
              "hanzi": "不客气，路上小心。",
              "pinyin": "Bú kèqi, lùshang xiǎoxīn.",
              "english": "You're welcome. Take care on the way."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "home",
    "title": "Household chores",
    "speaker": "Family member",
    "hanzi": "家人",
    "goal": "Share everyday responsibilities.",
    "opening": {
      "hanzi": "今天家里有点乱，你能帮忙吗？",
      "pinyin": "Jīntiān jiālǐ yǒudiǎn luàn, nǐ néng bāngmáng ma?",
      "english": "The house is a little messy today. Can you help?"
    },
    "branches": [
      {
        "reply": {
          "hanzi": "可以，我来洗碗。",
          "pinyin": "Kěyǐ, wǒ lái xǐwǎn.",
          "english": "Sure, I'll wash the dishes."
        },
        "followup": {
          "hanzi": "谢谢！我来收拾桌子。",
          "pinyin": "Xièxie! Wǒ lái shōushi zhuōzi.",
          "english": "Thanks! I'll tidy the table."
        },
        "choices": [
          {
            "reply": {
              "hanzi": "我们一起做吧。",
              "pinyin": "Wǒmen yìqǐ zuò ba.",
              "english": "Let's do it together."
            },
            "ending": {
              "hanzi": "好，这样更快。",
              "pinyin": "Hǎo, zhèyàng gèng kuài.",
              "english": "Okay, that'll be faster."
            }
          },
          {
            "reply": {
              "hanzi": "做完以后我们休息一下吧。",
              "pinyin": "Zuò wán yǐhòu wǒmen xiūxi yíxià ba.",
              "english": "Let's rest a little when we're done."
            },
            "ending": {
              "hanzi": "好主意！",
              "pinyin": "Hǎo zhǔyi!",
              "english": "Good idea!"
            }
          }
        ]
      },
      {
        "reply": {
          "hanzi": "可以，我来扫地。",
          "pinyin": "Kěyǐ, wǒ lái sǎodì.",
          "english": "Sure, I'll sweep the floor."
        },
        "followup": {
          "hanzi": "谢谢！我来倒垃圾。",
          "pinyin": "Xièxie! Wǒ lái dào lājī.",
          "english": "Thanks! I'll take out the rubbish."
        },
        "choices": [
          {
            "reply": {
              "hanzi": "我们一起做吧。",
              "pinyin": "Wǒmen yìqǐ zuò ba.",
              "english": "Let's do it together."
            },
            "ending": {
              "hanzi": "好，这样更快。",
              "pinyin": "Hǎo, zhèyàng gèng kuài.",
              "english": "Okay, that'll be faster."
            }
          },
          {
            "reply": {
              "hanzi": "做完以后我们休息一下吧。",
              "pinyin": "Zuò wán yǐhòu wǒmen xiūxi yíxià ba.",
              "english": "Let's rest a little when we're done."
            },
            "ending": {
              "hanzi": "好主意！",
              "pinyin": "Hǎo zhǔyi!",
              "english": "Good idea!"
            }
          }
        ]
      }
    ]
  }
]);
export const conversationById=id=>conversations.find(c=>c.id===id)||null;
export function startConversation(id){return conversationById(id)?{id,branch:null,choice:null}:null;}
export function conversationView(state){const c=conversationById(state?.id);if(!c)return null;const b=c.branches[state.branch],end=b?.choices[state.choice];const transcript=[{speaker:c.speaker,...c.opening}];if(b)transcript.push({speaker:'You',...b.reply},{speaker:c.speaker,...b.followup});if(end)transcript.push({speaker:'You',...end.reply},{speaker:c.speaker,...end.ending});return {title:c.title,goal:c.goal,transcript,options:end?[]:(b?b.choices:c.branches).map(x=>x.reply),complete:!!end};}
export function replyToConversation(state,index){const view=conversationView(state);if(!view||view.complete||!Number.isInteger(index)||index<0||index>=view.options.length)return state;return state.branch===null?{...state,branch:index}:{...state,choice:index};}
export function sanitizeCompleted(raw){return [...new Set(Array.isArray(raw)?raw.filter(id=>!!conversationById(id)):[])];}
